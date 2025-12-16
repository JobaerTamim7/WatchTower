from contextlib import asynccontextmanager
import logging
from log_monitor_backend.db.init_db import init_db

def setup_logging():
    logging.basicConfig(
        filemode='a',
    )

    if logging.getLogger().hasHandlers():
        logging.getLogger().handlers.clear()

    console_handler = logging.StreamHandler()
    logging.getLogger().addHandler(console_handler)
    file_handler = logging.FileHandler('../../app.log')
    logging.getLogger().addHandler(file_handler)

@asynccontextmanager
async def lifespan(app):
    setup_logging()
    logging.info("Application startup")
    init_db()
    try:
        yield
    finally:
        logging.info("Application shutdown")
