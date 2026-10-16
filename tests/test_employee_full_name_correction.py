from __future__ import annotations

import tempfile
import unittest
from datetime import date
from pathlib import Path
from urllib.parse import unquote
from unittest.mock import patch

from fastapi.testclient import TestClient

from src import (
    report_first_management,
    report_four_reconciliation,
    report_second_requests,
    report_third_closure,
    web_ui as ui,
)
from src.app_request_state import ensure_app_tables


ADMIN_ENV = {
    "WORK_ON_HOLIDAY_SUPERUSER_LOGIN": "root",
    "WORK_ON_HOLIDAY_SUPERUSER_PASSWORD": "test-password",
}


class EmployeeFullNameCorrectionTests(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.db_path = Path(self.tmp.name) / "name-correction.sqlite"
        db_patch = patch.object(ui, "DB_PATH", self.db_path)
        db_patch.start()
        self.addCleanup(db_patch.stop)
        env_patch = patch.dict("os.environ", ADMIN_ENV)
        env_patch.start()
        self.addCleanup(env_patch.stop)
        ui.ensure_app_tables_for_app()

        self.old_name = "Иванов Ивна Иванович"
        self.new_name = "Иванов Иван Иванович"
        self.employee_token = "employee-token"
        with ui.get_db_connection() as conn:
            employee = ui.register_employee_directory_entry(
                conn,
                self.old_name,
                "ivanov@example.org",
            )
            self.employee_key = employee["employee_key"]
            ui.upsert_employee_token(conn, self.employee_key, self.employee_token)
            ui.upsert_employee_grade_12_plus(conn, self.employee_key, True)
            ui.update_employee_admin_role(conn, self.employee_key, False, "setup")
            conn.execute(
                "INSERT INTO app_org_employee(employee_key, email, manager_key) VALUES (?, ?, NULL)",
                (self.employee_key, "ivanov@example.org"),
            )
            self.response_id = ui.insert_employee_request_row(
                conn,
                full_name=self.old_name,
                employee_key=self.employee_key,
                grade_12_plus=1,
                payment_type="Отгул",
                task_description="Сопровождение релиза",
                justification="Технологическое окно",
                planned_work_date="2026-10-17",
                planned_work_time="10:00 - 14:00",
                systems=["Пуаро"],
            )
            ui.upsert_request_state(
                conn,
                request_uid=f"req:{self.response_id}",
                response_id=self.response_id,
                full_name_key=self.employee_key,
                updates={
                    "status": "in_fact",
                    "actual_work_date": "2026-10-17",
                    "actual_work_time": "10:00 - 14:00",
                },
            )
            conn.execute(
                """
                INSERT INTO survey_responses (
                    response_id, source_row, start_time, full_name,
                    full_name_normalized, full_name_key, request_type,
                    actual_work_date, actual_work_time
                ) VALUES (?, ?, ?, ?, ?, ?, 'Указать отработанное время', ?, ?)
                """,
                (
                    self.response_id + 1,
                    self.response_id + 1,
                    "2026-10-18T15:00:00",
                    self.old_name,
                    self.old_name,
                    self.employee_key,
                    "2026-10-18",
                    "11:00 - 12:00",
                ),
            )

        self.client = TestClient(ui.app)
        self.addCleanup(self.client.close)

    def login_superuser(self) -> None:
        response = self.client.post(
            "/superuser/login",
            data={
                "superuser_login": "root",
                "superuser_password": "test-password",
            },
            follow_redirects=False,
        )
        self.assertEqual(response.status_code, 303)

    def correction_payload(self, **changes: str) -> dict[str, str]:
        return {
            "employee_key": self.employee_key,
            "new_full_name": self.new_name,
            "change_reason": "Опечатка при регистрации",
            **changes,
        }

    def test_only_admin_can_correct_full_name(self) -> None:
        guest = self.client.post(
            "/admin/employee/full-name",
            data=self.correction_payload(),
            follow_redirects=False,
        )
        self.assertEqual(guest.status_code, 303)
        self.assertTrue(guest.headers["location"].startswith("/?"))

        self.client.cookies.set(ui.EMPLOYEE_TOKEN_COOKIE_NAME, self.employee_token)
        employee = self.client.post(
            "/admin/employee/full-name",
            data=self.correction_payload(),
            follow_redirects=False,
        )
        self.assertEqual(employee.status_code, 303)
        self.assertTrue(employee.headers["location"].startswith("/?"))

        with ui.get_db_connection() as conn:
            self.assertEqual(ui.get_employee_display_name(conn, self.employee_key), self.old_name)
            self.assertEqual(conn.execute("SELECT COUNT(*) FROM app_employee_name_audit").fetchone()[0], 0)

    def test_admin_correction_updates_history_reports_and_preserves_identity(self) -> None:
        with ui.get_db_connection() as conn:
            token_before = dict(ui.get_employee_token_record(conn, self.employee_key))
            profile_before = ui.get_employee_profile(conn, self.employee_key)
            org_before = tuple(
                conn.execute(
                    "SELECT employee_key, email, manager_key FROM app_org_employee WHERE employee_key = ?",
                    (self.employee_key,),
                ).fetchone()
            )

        self.login_superuser()
        page = self.client.get("/admin/users")
        self.assertIn("Исправить ФИО", page.text)
        self.assertIn('action="/admin/employee/full-name"', page.text)
        self.assertIn("включая исторические", page.text)

        response = self.client.post(
            "/admin/employee/full-name",
            data=self.correction_payload(),
            follow_redirects=False,
        )
        self.assertEqual(response.status_code, 303)
        self.assertIn("Обновлено", unquote(response.headers["location"]))

        with ui.get_db_connection() as conn:
            directory = conn.execute(
                "SELECT full_name, work_email FROM app_employee_directory WHERE full_name_key = ?",
                (self.employee_key,),
            ).fetchone()
            self.assertEqual(tuple(directory), (self.new_name, "ivanov@example.org"))
            response_names = conn.execute(
                "SELECT DISTINCT full_name, full_name_normalized, full_name_key FROM survey_responses WHERE full_name_key = ?",
                (self.employee_key,),
            ).fetchall()
            self.assertEqual(
                {tuple(row) for row in response_names},
                {(self.new_name, self.new_name, self.employee_key)},
            )
            self.assertEqual(dict(ui.get_employee_token_record(conn, self.employee_key)), token_before)
            self.assertEqual(ui.get_employee_profile(conn, self.employee_key), profile_before)
            self.assertEqual(
                tuple(
                    conn.execute(
                        "SELECT employee_key, email, manager_key FROM app_org_employee WHERE employee_key = ?",
                        (self.employee_key,),
                    ).fetchone()
                ),
                org_before,
            )
            audit = conn.execute(
                """
                SELECT employee_key, old_full_name, new_full_name, change_reason, changed_by
                FROM app_employee_name_audit
                """
            ).fetchone()
            self.assertEqual(
                tuple(audit),
                (
                    self.employee_key,
                    self.old_name,
                    self.new_name,
                    "Опечатка при регистрации",
                    ui.SUPERUSER_KEY,
                ),
            )

        date_from = date(2026, 10, 12)
        date_to = date(2026, 10, 18)
        reports = (
            report_first_management.build_report_dataframe(str(self.db_path), date_from, date_to),
            report_second_requests.build_report_dataframe(str(self.db_path), date_from, date_to),
            report_third_closure.build_report_dataframe(str(self.db_path), date_from, date_to),
            report_four_reconciliation.build_report_dataframe(str(self.db_path), date_from, date_to),
        )
        for report in reports:
            with self.subTest(columns=list(report.columns)):
                self.assertFalse(report.empty)
                self.assertEqual(set(report["ФИО"]), {self.new_name})

    def test_invalid_or_unchanged_name_does_not_modify_data(self) -> None:
        self.login_superuser()
        for full_name, reason in (
            ("Ivanov Ivan", "Латиница"),
            ("Иванов", "Одна часть"),
            (self.old_name, "Без изменения"),
            (self.new_name, ""),
        ):
            with self.subTest(full_name=full_name, reason=reason):
                response = self.client.post(
                    "/admin/employee/full-name",
                    data=self.correction_payload(new_full_name=full_name, change_reason=reason),
                    follow_redirects=False,
                )
                self.assertEqual(response.status_code, 303)
                self.assertIn("level=error", response.headers["location"])

        with ui.get_db_connection() as conn:
            self.assertEqual(ui.get_employee_display_name(conn, self.employee_key), self.old_name)
            self.assertEqual(
                {row[0] for row in conn.execute(
                    "SELECT DISTINCT full_name FROM survey_responses WHERE full_name_key = ?",
                    (self.employee_key,),
                )},
                {self.old_name},
            )
            self.assertEqual(conn.execute("SELECT COUNT(*) FROM app_employee_name_audit").fetchone()[0], 0)

    def test_name_audit_migration_is_repeatable(self) -> None:
        with ui.get_db_connection() as conn:
            ensure_app_tables(conn)
            ensure_app_tables(conn)
            columns = {
                row[1]
                for row in conn.execute("PRAGMA table_info(app_employee_name_audit)").fetchall()
            }
        self.assertEqual(
            columns,
            {
                "audit_id",
                "employee_key",
                "old_full_name",
                "new_full_name",
                "change_reason",
                "changed_by",
                "changed_at",
            },
        )


if __name__ == "__main__":
    unittest.main()
