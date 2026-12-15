
from fastapi import APIRouter, UploadFile, File, HTTPException
from PIL import UnidentifiedImageError

from app.services.wildfire_inference import wildfire_model

router = APIRouter(tags=["AI Predictions"])


@router.post("/predict")
async def predict_wildfire(file: UploadFile = File(...)):

    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Please upload an image."
        )

    image_bytes = await file.read()

    if not image_bytes:
        raise HTTPException(
            status_code=400,
            detail="The uploaded image is empty."
        )

    try:
        result = wildfire_model.predict(image_bytes)
        return result

    except (UnidentifiedImageError, OSError, ValueError):
        raise HTTPException(
            status_code=400,
            detail="Could not process the uploaded image."
        )
