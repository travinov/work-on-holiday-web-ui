import io
import tempfile
import unittest
from datetime import date, timedelta
from html.parser import HTMLParser
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient
from openpyxl import load_workbook
from src import web_ui as ui, team_directory as directory
from src.astryx_ui import AstryxApplication


class Forms(HTMLParser):
    def __init__(self, text):
        super().__init__(); self.forms=[]; self.current=None; self.depth=0
        self.feed(text)
    def handle_starttag(self, tag, attrs):
        attrs=dict(attrs)
        if tag=='template': self.depth+=1
        if self.depth: return
        if tag=='form':
            self.current=[attrs.get('action',''),attrs.get('method','get'),attrs.get('enctype',''),[]]
            self.forms.append(self.current)
        if self.current is not None and tag in ('input','select','textarea','button') and attrs.get('name'):
            self.current[3].append((tag,attrs['name'],attrs.get('type',''),attrs.get('value','')))
    def handle_endtag(self,tag):
        if tag=='template':self.depth-=1
        if tag=='form':self.current=None


class AstryxInterfaceTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.addCleanup(self.temp.cleanup)
        patcher=patch.object(ui,'DB_PATH',Path(self.temp.name)/'shared.sqlite');patcher.start();self.addCleanup(patcher.stop)
        env=patch.dict('os.environ',{'WORK_ON_HOLIDAY_SUPERUSER_LOGIN':'root','WORK_ON_HOLIDAY_SUPERUSER_PASSWORD':'test-password'});env.start();self.addCleanup(env.stop)
        ui.ensure_app_tables_for_app()
        self.astryx=TestClient(AstryxApplication());self.classic=TestClient(ui.app)
        self.addCleanup(self.astryx.close);self.addCleanup(self.classic.close)
        with ui.get_db_connection() as conn:
            directory.apply_import(conn,directory.plan_import(conn,[['Руководитель Тестовый','manager@example.test',''],['Сотрудник Тестовый','worker@example.test','manager@example.test']]))
            self.keys={p['email']:p['key'] for p in directory.employees(conn).values()}
            for email,key in self.keys.items():ui.upsert_employee_token(conn,key,email)
        self.worker=self.keys['worker@example.test']

    def admin(self,client):
        return client.post('/superuser/login',data={'superuser_login':'root','superuser_password':'test-password'})

    def test_both_interfaces_keep_identical_business_forms(self):
        self.admin(self.astryx);self.admin(self.classic)
        for path in ['/', '/admin','/admin/users','/admin/requests','/admin/roster','/admin/test-data','/manager','/employee?admin_mode=1&employee_key='+self.worker]:
            with self.subTest(path=path):
                classic=self.classic.get(path);modern=self.astryx.get(path)
                self.assertEqual(classic.status_code,200);self.assertEqual(modern.status_code,200)
                self.assertEqual(Forms(classic.text).forms,Forms(modern.text).forms)
                self.assertIn('data-interface="astryx"',modern.text)
                self.assertIn('vendor/tabler',classic.text);self.assertNotIn('vendor/tabler',modern.text)

    def test_authentication_cookies_are_isolated_on_same_host(self):
        self.admin(self.classic)
        token=self.classic.cookies.get('woh_superuser');self.astryx.cookies.set('woh_superuser',token)
        self.assertNotIn('action="/superuser/logout"',self.astryx.get('/').text)
        self.admin(self.astryx)
        self.assertTrue(self.astryx.cookies.get('woh_astryx_superuser'))
        self.astryx.post('/superuser/logout')
        self.assertEqual(self.astryx.cookies.get('woh_superuser'),token)
        self.assertIn('action="/superuser/logout"',self.classic.get('/').text)

    def test_registration_token_and_logout_use_variant_cookie(self):
        response=self.astryx.post('/employee/login',data={'full_name':'Новиков Роман Сергеевич','work_email':'new@example.test'})
        self.assertIn('Токен сотрудника создан',response.text)
        self.assertTrue(self.astryx.cookies.get('woh_astryx_employee_token'))
        self.assertIsNone(self.astryx.cookies.get('woh_employee_token'))
        self.assertIn('Новиков Роман Сергеевич',self.astryx.get('/employee').text)
        self.astryx.post('/employee/logout');self.assertIsNone(self.astryx.cookies.get('woh_astryx_employee_token'))

    def test_shared_database_writes_night_split_and_excel(self):
        self.astryx.cookies.set('woh_astryx_employee_token','worker@example.test')
        day=(date.today()+timedelta(days=2)).isoformat()
        response=self.astryx.post('/employee/request/create',data={'employee_key':self.worker,'planned_work_date':day,'planned_work_time':'22:00 - 02:00','payment_type':'Отгул','task_description':'Ночной релиз Astryx','justification':'Технологическое окно','systems':'АС 1|АС 2|АС 3|АС 4|АС 5|АС 6'})
        self.assertNotIn('level=error',str(response.url))
        self.classic.cookies.set('woh_employee_token','worker@example.test')
        self.assertIn('Ночной релиз Astryx',self.classic.get('/employee').text)
        with ui.get_db_connection() as conn:
            rows=conn.execute('SELECT response_id FROM survey_responses').fetchall()
            self.assertEqual(len(rows),2)
            self.assertEqual(conn.execute('SELECT count(*) FROM response_systems').fetchone()[0],12)
        self.admin(self.astryx)
        exported=self.astryx.get('/admin/requests/export')
        self.assertEqual(exported.status_code,200)
        book=load_workbook(io.BytesIO(exported.content));self.addCleanup(book.close)
        self.assertEqual(book['Заявки'].max_row,3)

    def test_revoked_user_and_grade_checks_still_apply(self):
        self.astryx.cookies.set('woh_astryx_employee_token','worker@example.test')
        payload={'employee_key':self.worker,'planned_work_date':(date.today()+timedelta(days=1)).isoformat(),'planned_work_time':'10:00 - 12:00','payment_type':'Двойная оплата','task_description':'Проверка','justification':'Окно','systems':'АС'}
        with ui.get_db_connection() as conn:ui.upsert_employee_grade_12_plus(conn,self.worker,True)
        self.assertIn('Двойная оплата недоступна',self.astryx.post('/employee/request/create',data=payload).text)
        with ui.get_db_connection() as conn:ui.update_employee_status(conn,self.worker,'blocked','test','test')
        self.assertNotIn('action="/employee/request/create"',self.astryx.get('/employee').text)
        with ui.get_db_connection() as conn:self.assertEqual(conn.execute('SELECT count(*) FROM survey_responses').fetchone()[0],0)

    def test_variant_does_not_leak_to_classic_requests(self):
        for _ in range(3):
            self.assertIn('data-interface="astryx"',self.astryx.get('/').text)
            self.assertNotIn('data-interface="astryx"',self.classic.get('/').text)

    def test_serves_local_bundle_without_source_or_database(self):
        for name in ['app.css','app.js']:
            response=self.astryx.get('/static/astryx/'+name)
            self.assertEqual(response.status_code,200)
            self.assertEqual(response.content,(ui.STATIC_DIR/'astryx'/name).read_bytes())
        for path in ['/static/survey_results.db','/static/../src/web_ui.py']:
            self.assertEqual(self.astryx.get(path).status_code,404)

    def test_refuses_to_create_a_missing_shared_database(self):
        missing=Path(self.temp.name)/'missing.sqlite'
        with patch.object(ui,'DB_PATH',missing):
            with self.assertRaisesRegex(RuntimeError,'existing WORK_ON_HOLIDAY_DB_PATH'):
                with TestClient(AstryxApplication()):pass
        self.assertFalse(missing.exists())
