from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime

class SongRatingSchema(BaseModel):
    listener_id: int
    song_id: int
    rating: int = Field(ge=1, le=5)
    
    model_config = ConfigDict(extra="forbid")

class SongRatingResponse(BaseModel):
    id: int
    listener_id: int
    song_id: int
    rating: int
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)