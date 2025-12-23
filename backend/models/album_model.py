from datetime import date
from typing import Optional, List
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, ForeignKey
from database import Base

class AlbumModel(Base):
    __tablename__ = "albums"
    
    id: Mapped[int] = mapped_column(primary_key=True)
    album_name: Mapped[str] = mapped_column()
    number_of_tracks: Mapped[int] = mapped_column()
    date_release: Mapped[date] = mapped_column()
    image_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    
    singer_id: Mapped[int] = mapped_column(ForeignKey("singers.id"))
    singer: Mapped["Singer"] = relationship(back_populates="albums")
    
    songs: Mapped[List["SongModel"]] = relationship(back_populates="album")