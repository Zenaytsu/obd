from typing import Optional, List
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String
from database import Base
from .user_model import UserBase

class Listener(UserBase):
    __tablename__ = "listeners"
    
    username: Mapped[str] = mapped_column(String(100), unique=True)
    
    subscription: Mapped[Optional["SubscriptionModel"]] = relationship(
        back_populates="listener",
        uselist=False
    )
    listening_history: Mapped[List["ListeningHistoryModel"]] = relationship(back_populates="listener")
    song_ratings: Mapped[List["SongRatingModel"]] = relationship(back_populates="listener")
    
    def __repr__(self):
        return f"<Listener(id={self.id}, name={self.user_name})>"