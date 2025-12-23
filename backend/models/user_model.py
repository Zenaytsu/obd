from typing import Optional
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import String
from datetime import date
from database import Base

class UserBase(Base):
    __abstract__ = True
    
    id: Mapped[int] = mapped_column(primary_key=True)
    user_name: Mapped[str] = mapped_column(String(100))
    email: Mapped[str] = mapped_column(String(255), unique=True)
    password: Mapped[str] = mapped_column(String(255))
    image_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    user_type: Mapped[str] = mapped_column(String(20))
    created_at: Mapped[date] = mapped_column(default=date.today())