from pydantic import BaseModel, ConfigDict

class LanguageSchema(BaseModel):
    language_name: str
    model_config = ConfigDict(extra="forbid")