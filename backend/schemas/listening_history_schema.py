from pydantic import BaseModel, ConfigDict
from datetime import datetime

class ListeningHistorySchema(BaseModel):
    listener_id: int
    song_id: int
    duration: int
    
    model_config = ConfigDict(extra="forbid")

class ListeningHistoryResponse(BaseModel):
    id: int
    listener_id: int
    song_id: int
    listen_date: datetime
    duration: int
    
    model_config = ConfigDict(from_attributes=True)