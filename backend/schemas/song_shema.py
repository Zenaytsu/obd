from pydantic import BaseModel, ConfigDict
from typing import Optional

class SongSchema(BaseModel):
    song_name: str
    song_length: float
    song_text: str
    image_url: Optional[str] = None
    
    model_config = ConfigDict(extra="forbid")