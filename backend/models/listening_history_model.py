from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import ForeignKey, DateTime
from datetime import datetime
from database import Base

class ListeningHistoryModel(Base):
    __tablename__ = "listening_history"
    
    id: Mapped[int] = mapped_column(primary_key=True)
    listener_id: Mapped[int] = mapped_column(ForeignKey("listeners.id"))
    song_id: Mapped[int] = mapped_column(ForeignKey("songs.id"))
    listen_date: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    duration: Mapped[int] = mapped_column()
    
    listener: Mapped["Listener"] = relationship(back_populates="listening_history")
    song: Mapped["SongModel"] = relationship(back_populates="listening_history")