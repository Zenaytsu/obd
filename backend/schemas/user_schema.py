from pydantic import BaseModel, ConfigDict
from typing import Optional

class UserSchema(BaseModel):
    user_name: str
    email: str
    password: str
    image_url: Optional[str] = None
    user_type: str
    model_config = ConfigDict(extra="forbid")