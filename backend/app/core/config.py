
import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    PROJECT_NAME = "SENTINEL-X"
    VERSION = "1.0.0"

    DATABASE_URL = os.getenv(
        "DATABASE_URL",
        "sqlite:///./sentinel_x.db"
    )


settings = Settings()
