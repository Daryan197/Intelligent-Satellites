
from pathlib import Path
from io import BytesIO

import numpy as np
import tensorflow as tf
from PIL import Image


MODEL_PATH = (
    Path(__file__).resolve().parents[3]
    / "AI"
    / "models"
    / "quantized"
    / "mobilenetv2_wildfire_int8.tflite"
)

IMAGE_SIZE = (224, 224)


class WildfireInference:

    def __init__(self):
        if not MODEL_PATH.exists():
            raise FileNotFoundError(
                f"AI model not found: {MODEL_PATH}"
            )

        self.interpreter = tf.lite.Interpreter(
            model_path=str(MODEL_PATH)
        )

        self.interpreter.allocate_tensors()

        self.input_details = (
            self.interpreter.get_input_details()[0]
        )

        self.output_details = (
            self.interpreter.get_output_details()[0]
        )

        self.input_scale, self.input_zero_point = (
            self.input_details["quantization"]
        )

        self.output_scale, self.output_zero_point = (
            self.output_details["quantization"]
        )

    def get_model_info(self):
        return {
            "id": "mobilenetv2-wildfire-int8",
            "name": "MobileNetV2 Wildfire Classifier",
            "architecture": "MobileNetV2",
            "precision": "INT8",
            "sizeMB": round(MODEL_PATH.stat().st_size / (1024 * 1024), 2),
            "trained": True,
        }

    def predict(self, image_bytes):

        image = Image.open(BytesIO(image_bytes))
        image = image.convert("RGB")
        image = image.resize(IMAGE_SIZE)

        image_array = np.asarray(
            image,
            dtype=np.float32
        )

        image_array = (image_array / 127.5) - 1.0
        image_array = np.expand_dims(
            image_array,
            axis=0
        )

        quantized_input = np.round(
            image_array / self.input_scale
            + self.input_zero_point
        )

        quantized_input = np.clip(
            quantized_input,
            -128,
            127
        ).astype(np.int8)

        self.interpreter.set_tensor(
            self.input_details["index"],
            quantized_input
        )

        self.interpreter.invoke()

        quantized_output = self.interpreter.get_tensor(
            self.output_details["index"]
        )

        wildfire_probability = (
            quantized_output.astype(np.float32)
            - self.output_zero_point
        ) * self.output_scale

        wildfire_probability = float(
            np.clip(wildfire_probability[0][0], 0.0, 1.0)
        )

        prediction = (
            "Wildfire"
            if wildfire_probability >= 0.5
            else "No Wildfire"
        )

        confidence = (
            wildfire_probability
            if prediction == "Wildfire"
            else 1.0 - wildfire_probability
        )

        return {
            "prediction": prediction,
            "confidence": round(confidence * 100, 2),
            "wildfire_probability": round(
                wildfire_probability * 100, 2
            ),
            "model": "MobileNetV2 INT8"
        }


wildfire_model = WildfireInference()
