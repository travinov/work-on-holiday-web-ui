"""Second UI, same routes and database. Run with uvicorn on port 8082."""
from http.cookies import CookieError, SimpleCookie

from src import web_ui


class AstryxApplication:
    """Request-local presentation and independent login cookies.

    Cookies are scoped by host, not port. Translating the two auth names keeps
    signing in/out here from changing the session in the existing interface.
    No handler, database model or permission check is replaced.
    """
    cookie_names = {
        "woh_superuser": "woh_astryx_superuser",
        "woh_employee_token": "woh_astryx_employee_token",
    }

    def __init__(self):
        self.backend = web_ui.app

    async def __call__(self, scope, receive, send):
        if scope["type"] == "lifespan":
            if not web_ui.DB_PATH.is_file():
                raise RuntimeError("Astryx requires the existing WORK_ON_HOLIDAY_DB_PATH; database not found")
            return await self.backend(scope, receive, send)
        if scope["type"] != "http":
            return await self.backend(scope, receive, send)
        scope = dict(scope)
        scope["state"] = {**scope.get("state", {}), "interface": "astryx"}
        headers = []
        for key, value in scope.get("headers", []):
            if key == b"cookie":
                cookies = SimpleCookie()
                try:
                    cookies.load(value.decode("latin-1"))
                except CookieError:
                    cookies = SimpleCookie()
                for original, isolated in self.cookie_names.items():
                    cookies.pop(original, None)
                    if isolated in cookies:
                        cookies[original] = cookies[isolated].value
                        del cookies[isolated]
                value = "; ".join(m.OutputString() for m in cookies.values()).encode("latin-1")
            headers.append((key, value))
        scope["headers"] = headers

        async def variant_send(message):
            if message["type"] == "http.response.start":
                message = dict(message)
                result = []
                for key, value in message.get("headers", []):
                    if key == b"set-cookie":
                        for original, isolated in self.cookie_names.items():
                            prefix = original.encode() + b"="
                            if value.startswith(prefix):
                                value = isolated.encode() + value[len(original):]
                                break
                    result.append((key, value))
                result.append((b"x-work-on-holiday-interface", b"astryx"))
                message["headers"] = result
            await send(message)

        await self.backend(scope, receive, variant_send)


app = AstryxApplication()
