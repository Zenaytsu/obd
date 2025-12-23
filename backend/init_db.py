import asyncio
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).parent))

from database import engine, Base, async_session
from models.song_model import SongModel
from models.language_model import LanguageModel
from models.genre_model import GenreModel
from models.album_model import AlbumModel
from models.tariff_model import TariffModel
from models.subscription_model import SubscriptionModel
from models.listener_model import Listener
from models.singer_model import Singer
from models.admin_model import Admin
from sqlalchemy import select

async def init_database():
    print("Создание таблиц в базе данных...")
    
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    
    print("Все таблицы успешно созданы!")
    
    async with async_session() as session:
        try:
            result = await session.execute(select(SongModel))
            count_songs = len(result.scalars().all())
            print(f"В таблице songs: {count_songs} записей")
            
            result = await session.execute(select(LanguageModel))
            count_languages = len(result.scalars().all())
            print(f"В таблице languages: {count_languages} записей")
            
            result = await session.execute(select(GenreModel))
            count_genres = len(result.scalars().all())
            print(f"В таблице genres: {count_genres} записей")
            
        except Exception as e:
            print(f" Ошибка при подключении к базе данных: {e}")
            sys.exit(1)

if __name__ == "__main__":
    asyncio.run(init_database())