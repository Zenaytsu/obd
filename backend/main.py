from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
from database import engine, Base

# Импорт всех моделей
from models.song_model import SongModel
from models.language_model import LanguageModel
from models.genre_model import GenreModel
from models.album_model import AlbumModel
from models.tariff_model import TariffModel
from models.subscription_model import SubscriptionModel
from models.listener_model import Listener
from models.singer_model import Singer
from models.admin_model import Admin
from models.listening_history_model import ListeningHistoryModel
from models.song_rating_model import SongRatingModel

# Импорт роутера, который объединяет всё
from routers.song_router import main_router

app = FastAPI()

@app.on_event("startup")
async def startup_event():
    print("🔄 Создание/проверка таблиц...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    print("✅ Все таблицы проверены/созданы")
    
    # Проверяем таблицы через SQL-запрос
    async with engine.connect() as conn:
        from sqlalchemy import text
        result = await conn.execute(text("""
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
            ORDER BY table_name
        """))
        tables = [row[0] for row in result.fetchall()]
        
        print(f"\n📊 Таблицы в базе данных:")
        for table in tables:
            print(f"  • {table}")
        
        # Проверяем ключевые таблицы
        required_tables = [
            'listeners', 'singers', 'admins', 'songs', 'albums',
            'genres', 'languages', 'tariffs', 'subscriptions',
            'listening_history', 'song_ratings'
        ]
        
        print(f"\n🔍 Проверка пользовательских таблиц:")
        for table in required_tables:
            if table in tables:
                print(f"  ✅ {table} — создана")
            else:
                print(f"  ❌ {table} — отсутствует!")

app.include_router(main_router)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173", 
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "Добро пожаловать в музыкальный сервис!",
        "endpoints": {
            "songs": "/songs",
            "albums": "/albums",
            "singers": "/singers",
            "health": "/health"
        }
    }