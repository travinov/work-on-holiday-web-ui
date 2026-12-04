"""Select a presentation per request without duplicating application routes."""
from pathlib import Path

from fastapi.templating import Jinja2Templates
from jinja2 import ChoiceLoader, FileSystemLoader


class InterfaceTemplates(Jinja2Templates):
    def __init__(self, directory: str):
        super().__init__(directory=directory)
        self.astryx = Jinja2Templates(directory=directory)
        self.astryx.env.loader = ChoiceLoader([
            FileSystemLoader(str(Path(directory) / "astryx")),
            FileSystemLoader(directory),
        ])
        # Configuration and permissions remain identical for both interfaces.
        self.astryx.env.globals = self.env.globals
        self.astryx.context_processors = self.context_processors

    def TemplateResponse(self, request, name, context=None, **kwargs):
        if request.scope.get("state", {}).get("interface") == "astryx":
            return self.astryx.TemplateResponse(request, name, context, **kwargs)
        return super().TemplateResponse(request, name, context, **kwargs)
