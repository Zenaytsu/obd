from __future__ import annotations
from typing import Optional, List
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, Text, Table, Column, ForeignKey
from database import Base

song_singer = Table(
    'song_singer',
    Base.metadata,
    Column('song_id', ForeignKey('songs.id'), primary_key=True),
    Column('singer_id', ForeignKey('singers.id'), primary_key=True)
)

class SongModel(Base):
    __tablename__ = "songs"
    
    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    song_name: Mapped[str] = mapped_column(String(200), nullable=False, index=True)
    song_length: Mapped[float] = mapped_column(nullable=False)
    song_text: Mapped[str] = mapped_column(Text, nullable=False)
    image_url: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    
    genre_id: Mapped[int] = mapped_column(ForeignKey("genres.id"))
    genre: Mapped["GenreModel"] = relationship(back_populates="songs")
    
    language_id: Mapped[int] = mapped_column(ForeignKey("languages.id"))
    language: Mapped["LanguageModel"] = relationship(back_populates="songs")
    
    album_id: Mapped[Optional[int]] = mapped_column(ForeignKey("albums.id"), nullable=True)
    album: Mapped[Optional["AlbumModel"]] = relationship(back_populates="songs")

    listening_history: Mapped[List["ListeningHistoryModel"]] = relationship(back_populates="song")
    song_ratings: Mapped[List["SongRatingModel"]] = relationship(back_populates="song")
    
    singers: Mapped[List["Singer"]] = relationship(
        secondary=song_singer,
        back_populates="songs"
    )
    
    def __repr__(self) -> str:
        return f"<Song(id={self.id}, name='{self.song_name}')>"