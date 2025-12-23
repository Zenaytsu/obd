from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import ForeignKey, CheckConstraint
from datetime import datetime
from database import Base

class SongRatingModel(Base):
    __tablename__ = "song_ratings"
    
    id: Mapped[int] = mapped_column(primary_key=True)
    listener_id: Mapped[int] = mapped_column(ForeignKey("listeners.id"))
    song_id: Mapped[int] = mapped_column(ForeignKey("songs.id"))
    rating: Mapped[int] = mapped_column()
    created_at: Mapped[datetime] = mapped_column(default=datetime.utcnow)
    
    __table_args__ = (
        CheckConstraint('rating >= 1 AND rating <= 5', name='rating_range'),
    )
    
    listener: Mapped["Listener"] = relationship(back_populates="song_ratings")
    song: Mapped["SongModel"] = relationship(back_populates="song_ratings")