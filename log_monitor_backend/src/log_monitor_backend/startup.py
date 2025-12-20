from contextlib import asynccontextmanager
import logging

def setup_logging():
    logging.basicConfig(
        filemode='a',
    )
    logging.getLogger().setLevel(logging.INFO)
    if logging.getLogger().hasHandlers():
        logging.getLogger().handlers.clear()

    console_handler = logging.StreamHandler()
    logging.getLogger().addHandler(console_handler)
    file_handler = logging.FileHandler('app.log')
    logging.getLogger().addHandler(file_handler)

@asynccontextmanager
async def lifespan(app):
    setup_logging()
    logging.getLogger().info("Application startup")
    yield