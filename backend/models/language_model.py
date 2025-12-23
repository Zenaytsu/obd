from typing import List
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String
from database import Base

class LanguageModel(Base):
    __tablename__ = "languages"
    
    id: Mapped[int] = mapped_column(primary_key=True)
    language_name: Mapped[str] = mapped_column(String(100), unique=True)
    
    songs: Mapped[List["SongModel"]] = relationship(
        back_populates="language"
    )