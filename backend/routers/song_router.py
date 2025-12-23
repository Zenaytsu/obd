from fastapi import APIRouter

from api.song_api import router as song_router
from api.language_api import router as language_router
from api.genre_api import router as genre_router
from api.album_api import router as album_router
from api.tariff_api import router as tariff_router
from api.subscription_api import router as subscription_router
from api.listener_api import router as listener_router
from api.singer_api import router as singer_router
from api.admin_api import router as admin_router
from api.listening_history_api import router as listening_history_router
from api.song_rating_api import router as song_rating_router
from api.reports_api import router as reports_router
from api.reports_api_v2 import router as reports_v2_router

main_router = APIRouter()

main_router.include_router(song_router)
main_router.include_router(language_router)
main_router.include_router(genre_router)
main_router.include_router(album_router)
main_router.include_router(tariff_router)
main_router.include_router(subscription_router)
main_router.include_router(listener_router)
main_router.include_router(singer_router)
main_router.include_router(admin_router)
main_router.include_router(listening_history_router)
main_router.include_router(song_rating_router)
main_router.include_router(reports_router)
main_router.include_router(reports_v2_router)

@main_router.get("/health")
async def health_check():
    return {"status": "ok", "message": "API is running"}