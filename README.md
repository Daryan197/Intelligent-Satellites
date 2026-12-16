# Radiation-Robust Intelligent Satellites

### Evaluating and Improving the Fault Tolerance of Quantized Machine Learning Models for Onboard Wildfire Detection

## Overview

Satellites operate in harsh radiation environments where high-energy particles can interfere with electronic components and cause computational errors.

One example is a **Single-Event Upset (SEU)**, which occurs when a radiation event causes a bit in a computer's memory to change its state. These errors can potentially affect machine learning models running onboard satellites, leading to incorrect predictions and reduced reliability.

This project investigates how radiation-induced bit errors affect quantized machine learning models used for early wildfire detection.

Using a lightweight MobileNet architecture, the project will simulate bit flips in model weights, measure their impact on wildfire detection performance, and investigate software-level techniques for improving model resilience.

The ultimate goal is to explore how intelligent satellites can maintain reliable AI-based environmental monitoring capabilities despite potential hardware faults caused by radiation.

## Research Question

**How do radiation-induced bit flips affect the reliability of quantized machine learning models used for onboard wildfire detection, and what low-cost techniques can improve their resilience?**

## Project Objectives

- Develop a lightweight machine learning model capable of identifying wildfire-related imagery.
- Convert the trained model into an INT8 quantized representation.
- Simulate radiation-induced Single-Event Upsets through controlled bit-flip injection.
- Investigate how different bit positions affect model predictions.
- Measure the degradation of wildfire detection recall under different fault conditions.
- Evaluate software-level fault protection techniques.
- Compare model reliability, computational overhead, and protection effectiveness.

## How the System Works

The proposed system follows this workflow:

1. **Satellite Image Collection:** Obtain satellite imagery containing normal environmental conditions, smoke, and wildfire activity.
2. **Machine Learning Training:** Train a MobileNet model to classify wildfire-related imagery.
3. **Model Quantization:** Convert the trained model from FP32 to INT8 to reduce storage and computational requirements.
4. **Fault Injection:** Introduce simulated random bit flips into the quantized model's weights to represent potential radiation-induced errors.
5. **Performance Evaluation:** Measure how the injected errors affect model predictions and wildfire detection recall.
6. **Fault Protection:** Apply techniques such as weight clipping and redundancy to improve model reliability.
7. **Experimental Comparison:** Compare the original, corrupted, and protected models under different fault conditions.

## Technical Concepts

| Concept                  | Description                                                                |
| ------------------------ | -------------------------------------------------------------------------- |
| Single-Event Upset (SEU) | A radiation-induced change in the state of a memory bit                    |
| MobileNet                | A lightweight convolutional neural network architecture                    |
| Quantization             | Reducing model weight precision, such as FP32 to INT8                      |
| Bit-Flip Injection       | Artificially changing binary bits to simulate memory corruption            |
| Edge AI                  | Running machine learning directly on local hardware                        |
| Fault Tolerance          | The ability of a system to continue operating despite errors               |
| Weight Clipping          | Restricting model weights to a predefined numerical range                  |
| Redundancy               | Using additional computations or model copies to detect or mitigate errors |

## Proposed Technologies

| Technology       | Purpose                                          |
| ---------------- | ------------------------------------------------ |
| Python           | Primary programming language                     |
| PyTorch          | Model development and training                   |
| TensorFlow Lite  | INT8 model conversion and deployment experiments |
| NumPy            | Binary manipulation and fault injection          |
| OpenCV           | Image processing                                 |
| Scikit-learn     | Model evaluation                                 |
| Matplotlib       | Experimental visualization                       |
| Jupyter Notebook | Research and experimentation                     |

## Dataset Sources

The project will investigate publicly available satellite and wildfire datasets.

Potential sources include:

- **NASA FIRMS:** Active fire and thermal anomaly observations.
- **NASA MODIS:** Satellite observations for environmental monitoring.
- **NASA VIIRS:** Active fire and thermal anomaly data.
- **Sentinel-2:** Multispectral satellite imagery.
- **Public Wildfire Image Datasets:** Additional imagery for smoke and fire classification.

Dataset selection will consider image quality, available labels, class balance, and suitability for machine learning experiments.

## Experimental Design

The project will compare multiple experimental conditions.

### Experiment A: Baseline Model

Train and evaluate the original MobileNet model without simulated corruption.

This establishes the reference performance against which other experiments will be compared.

### Experiment B: Radiation Fault Simulation

Introduce controlled bit flips into the quantized model's weights.

Investigate:

- Different bit-flip probabilities.
- Different bit positions.
- Random versus targeted weight corruption.
- The effect of corruption on individual model layers.

### Experiment C: Weight Clipping

Apply weight clipping to investigate whether restricting corrupted weight values can reduce performance degradation.

Compare the results against the unprotected corrupted model.

### Experiment D: Redundancy

Investigate redundant model execution and prediction voting to determine whether additional model copies can improve reliability.

Measure the additional computational and memory requirements.

## Evaluation Metrics

The following metrics will be used to evaluate the experiments.

| Metric                  | Purpose                                                     |
| ----------------------- | ----------------------------------------------------------- |
| Accuracy                | Overall classification correctness                          |
| Precision               | How many predicted wildfire detections are correct          |
| Recall                  | How many actual wildfire examples are successfully detected |
| F1-Score                | Balance between precision and recall                        |
| Inference Time          | Time required to generate a prediction                      |
| Model Size              | Storage required by the model                               |
| Memory Overhead         | Additional memory required for protection                   |
| Performance Degradation | Change in model performance after corruption                |

Special attention will be given to **wildfire detection recall**, since missing a potential wildfire is an important failure scenario.

## Expected Outcomes

The project aims to:

- Demonstrate how simulated radiation-induced bit flips affect quantized neural network performance.
- Identify which bit positions and model layers are most vulnerable.
- Measure the impact of weight corruption on wildfire detection recall.
- Evaluate the effectiveness of weight clipping and redundancy.
- Identify practical trade-offs between fault protection and computational overhead.
- Develop a prototype demonstrating more fault-tolerant onboard machine learning.

## Future Development

Potential future improvements include:

- Testing additional lightweight architectures such as EfficientNet.
- Investigating alternative fault-tolerant techniques.
- Exploring error detection and correction mechanisms.
- Evaluating different quantization formats.
- Simulating more realistic radiation-induced fault patterns.
- Testing optimized models on embedded hardware representative of satellite computing environments.
- Exploring onboard wildfire alert generation and ground station communication.

## Project Limitations

This project uses software-based fault injection to simulate radiation-induced bit errors.

It does not expose physical hardware to radiation or constitute satellite hardware radiation qualification.

The simulated faults provide a controlled way to investigate the potential impact of memory corruption on machine learning model reliability.

Actual radiation effects depend on hardware architecture, particle energy, device characteristics, and operating conditions.

## Project Status

**Status:** Planning / Initial Development

The project is currently focused on researching radiation effects on onboard computing systems, developing a wildfire detection model, and designing controlled fault-injection experiments.

The long-term objective is to demonstrate how software-level fault-tolerance techniques can improve the reliability of machine learning systems operating in space environments.

---

## Project Focus

Artificial Intelligence | Space Technology | Machine Learning | Edge AI | Radiation Effects | Fault-Tolerant Computing | Wildfire Detection
