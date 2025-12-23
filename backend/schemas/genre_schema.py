from pydantic import BaseModel, ConfigDict

class GenreSchema(BaseModel):
    genre_name: str
    model_config = ConfigDict(extra="forbid")