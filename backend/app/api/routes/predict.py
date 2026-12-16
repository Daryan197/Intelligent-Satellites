
from fastapi import APIRouter, File, HTTPException, UploadFile, status
from PIL import UnidentifiedImageError

from app.services.wildfire_inference import wildfire_model

router = APIRouter(tags=["AI Predictions"])
MAX_IMAGE_SIZE_BYTES = 20 * 1024 * 1024


@router.get("/model/info")
def get_model_info():
    return wildfire_model.get_model_info()


@router.post("/predict")
async def predict_wildfire(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload an image.",
        )

    image_bytes = await file.read(MAX_IMAGE_SIZE_BYTES + 1)

    if len(image_bytes) > MAX_IMAGE_SIZE_BYTES:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="The uploaded image must be smaller than 20 MB.",
        )

    if not image_bytes:
        raise HTTPException(
            status_code=400,
            detail="The uploaded image is empty.",
        )

    try:
        result = wildfire_model.predict(image_bytes)
        return result

    except (UnidentifiedImageError, OSError, ValueError):
        raise HTTPException(
            status_code=400,
            detail="Could not process the uploaded image.",
        )
