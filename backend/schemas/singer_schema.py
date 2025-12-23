from pydantic import BaseModel, ConfigDict, EmailStr
from typing import Optional

class SingerSchema(BaseModel):
    user_name: str
    email: EmailStr
    password: str
    stage_name: str 
    image_url: Optional[str] = None
    model_config = ConfigDict(extra="forbid")