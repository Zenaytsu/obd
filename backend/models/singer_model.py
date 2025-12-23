from typing import List
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String
from database import Base
from .user_model import UserBase

class Singer(UserBase):
    __tablename__ = "singers"
    
    stage_name: Mapped[str] = mapped_column(String(100))
    
    songs: Mapped[List["SongModel"]] = relationship(
        secondary="song_singer",
        back_populates="singers"
    )
    
    albums: Mapped[List["AlbumModel"]] = relationship(
        back_populates="singer",
        cascade="all, delete-orphan"
    )
    
    def __repr__(self):
        return f"<Singer(id={self.id}, stage_name={self.stage_name})>"