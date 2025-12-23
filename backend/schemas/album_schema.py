from pydantic import BaseModel, ConfigDict
from typing import Optional
from datetime import date

class AlbumSchema(BaseModel):
    album_name: str
    number_of_tracks: int
    date_release: date
    singer_id: int  # Добавлено поле
    image_url: Optional[str] = None
    model_config = ConfigDict(extra="forbid")