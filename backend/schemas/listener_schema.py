from pydantic import BaseModel, ConfigDict, EmailStr
from typing import Optional
from datetime import date

class ListenerSchema(BaseModel):
    user_name: str
    email: EmailStr
    password: str
    image_url: Optional[str] = None
    model_config = ConfigDict(extra="forbid")