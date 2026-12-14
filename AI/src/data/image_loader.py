from pathlib import Path

import random
import numpy as np
from PIL import Image


IMAGE_SIZE = (224, 224)


def load_image(image_path):
    """
    Load an image, resize it, convert it to RGB,
    and normalize pixel values for MobileNetV2.
    """

    with Image.open(image_path) as img:
        img = img.convert("RGB")
        img = img.resize(IMAGE_SIZE, Image.Resampling.LANCZOS)

        image_array = np.asarray(img, dtype=np.float32)

    # Normalize pixel values from 0-255 to -1 to 1
    image_array = (image_array / 127.5) - 1.0

    return image_array

def load_batch(image_paths, batch_size=32):
    """
    Load a batch of images and return their labels.
    """

    images = []
    labels = []

    for image_path in image_paths:
        image = load_image(image_path)
        images.append(image)

        # Wildfire = 1, No wildfire = 0
        label = 1 if image_path.parent.name == "wildfire" else 0
        labels.append(label)

        if len(images) == batch_size:
            yield np.array(images), np.array(labels)

            images = []
            labels = []

    # Return any remaining images
    if images:
        yield np.array(images), np.array(labels)

def get_image_paths(dataset_path, split):
    """
    Collect image paths and labels for a dataset split.
    """

    image_paths = []

    for label in ["nowildfire", "wildfire"]:
        folder = Path(dataset_path) / split / label

        for image_path in folder.glob("*.jpg"):
            image_paths.append(image_path)

    return image_paths

def load_dataset(dataset_path, split, batch_size=32, shuffle=False):
    """
    Load a dataset split in batches.
    """

    image_paths = get_image_paths(dataset_path, split)

    if shuffle:
        random.Random(42).shuffle(image_paths)

    yield from load_batch(image_paths, batch_size)