from sqlalchemy.orm import Mapped, mapped_column
from database import Base
from .user_model import UserBase

class Admin(UserBase):
    __tablename__ = "admins"
    
    admin_level: Mapped[int] = mapped_column(default=1)
    can_manage_users: Mapped[bool] = mapped_column(default=False)
    can_manage_content: Mapped[bool] = mapped_column(default=True)
    
    def __repr__(self):
        return f"<Admin(id={self.id}, level={self.admin_level})>"