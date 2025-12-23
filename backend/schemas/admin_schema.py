from pydantic import BaseModel, ConfigDict, EmailStr
from typing import Optional

class AdminSchema(BaseModel):
    user_name: str
    email: EmailStr
    password: str
    admin_level: int = 1
    can_manage_users: bool = False
    can_manage_content: bool = True
    image_url: Optional[str] = None
    model_config = ConfigDict(extra="forbid")