from typing import List
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String
from database import Base

class GenreModel(Base):
    __tablename__ = "genres"
    
    id: Mapped[int] = mapped_column(primary_key=True)
    genre_name: Mapped[str] = mapped_column(String(100), unique=True)
    
    songs: Mapped[List["SongModel"]] = relationship(back_populates="genre")