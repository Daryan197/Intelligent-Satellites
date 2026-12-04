# Project Requirements
## Radiation-Robust Intelligent Satellites

**Project:** Evaluating and Improving the Fault Tolerance of Quantized Machine Learning Models for Onboard Wildfire Detection

**Status:** Planning / Initial Development

## 1. Introduction

### 1.1 Purpose

This project investigates how radiation-induced Single-Event Upsets (SEUs) can affect machine learning models operating in satellite environments.

Using a quantized MobileNet model, the project will simulate radiation-induced bit errors, measure their impact on wildfire detection performance, and evaluate software-level fault-tolerance techniques.

A React-based dashboard will provide an interactive interface for visualizing wildfire detections, model performance, fault injection experiments, and protection comparisons.

### 1.2 Project Goals

- Develop a lightweight wildfire detection model.
- Investigate the impact of radiation-induced bit flips on machine learning weights.
- Convert the model into an INT8 quantized representation.
- Simulate Single-Event Upsets through controlled fault injection.
- Evaluate weight clipping and redundancy as protection techniques.
- Measure model reliability and performance degradation.
- Develop an interactive React dashboard for visualizing experimental results.

---

## 2. System Architecture

The application will consist of three primary components.

### 2.1 Machine Learning and Simulation

**Technology: Python**

Responsibilities:

- Collect and preprocess satellite imagery.
- Train the MobileNet wildfire detection model.
- Perform model quantization.
- Inject simulated bit flips into model weights.
- Implement fault-tolerance techniques.
- Evaluate model performance.
- Export experiment results.

### 2.2 Backend

**Technology: Python + FastAPI**

Responsibilities:

- Provide API endpoints for the React frontend.
- Load and execute trained machine learning models.
- Receive image classification requests.
- Execute fault injection experiments.
- Retrieve experimental results.
- Provide model performance metrics.
- Return wildfire detection information.

### 2.3 Frontend

**Technology: React**

Responsibilities:

- Display the wildfire monitoring dashboard.
- Visualize wildfire detection results.
- Display model performance metrics.
- Provide controls for fault injection experiments.
- Compare different fault-protection techniques.
- Display experiment history and results.

---

## 3. Functional Requirements

### 3.1 Dataset Management

The system must:

- Support publicly available wildfire and satellite imagery datasets.
- Support image preprocessing and normalization.
- Organize images according to classification labels.
- Separate training, validation, and testing datasets.
- Support normal forest, smoke, and active fire classifications.

Potential data sources:

- NASA FIRMS
- NASA MODIS
- NASA VIIRS
- Sentinel-2
- Public wildfire image datasets

### 3.2 Machine Learning Model

The system must:

- Implement a MobileNet-based image classification model.
- Train the model using wildfire-related imagery.
- Classify images into predefined categories.
- Evaluate the model using appropriate classification metrics.
- Save trained model weights for future experiments.

### 3.3 Model Quantization

The system must:

- Support conversion from FP32 to INT8.
- Preserve a baseline model for comparison.
- Measure model size before and after quantization.
- Evaluate classification performance after quantization.
- Support subsequent fault-injection experiments.

### 3.4 Radiation Fault Simulation

The system must:

- Simulate radiation-induced Single-Event Upsets.
- Inject controlled bit flips into quantized model weights.
- Support configurable bit-flip probabilities.
- Support different bit positions.
- Support random and targeted fault injection.
- Record the number and location of injected errors.
- Preserve the original model for comparison.

### 3.5 Fault-Tolerance Techniques

The system must investigate the following techniques.

**Weight Clipping**

- Define acceptable weight ranges.
- Restrict weights outside specified ranges.
- Evaluate model performance after clipping.
- Compare results against unprotected corrupted models.

**Redundancy**

- Support multiple model executions or copies.
- Compare predictions from redundant models.
- Investigate voting-based prediction mechanisms.
- Measure additional memory and processing overhead.

### 3.6 Performance Evaluation

The system must measure:

- Accuracy
- Precision
- Recall
- F1-score
- Inference time
- Model size
- Memory overhead
- Performance degradation

Special attention must be given to wildfire detection recall.

### 3.7 React Dashboard

The frontend must provide the following sections.

**A. Overview Dashboard**

Display:

- Project status.
- Active model information.
- Total images analyzed.
- Total potential wildfire detections.
- Current model performance.
- Recent experiment results.

**B. Wildfire Monitoring**

Display:

- Uploaded or selected satellite imagery.
- Model classification results.
- Detection confidence.
- Detection timestamps.
- Geographic coordinates when available.
- Potential wildfire locations on an interactive map.

**C. Radiation Fault Simulator**

Provide controls for:

- Selecting a model.
- Configuring bit-flip probability.
- Selecting bit positions.
- Selecting affected model layers.
- Running fault-injection experiments.

Display the resulting performance changes.

**D. Fault Protection Comparison**

Compare:

- Original model.
- Quantized model.
- Corrupted model.
- Model with weight clipping.
- Model with redundancy.

Display performance comparisons using charts and tables.

**E. Experiment History**

Display:

- Previous experiment runs.
- Experiment configurations.
- Number of injected bit errors.
- Model performance.
- Protection techniques used.
- Experiment timestamps.

---

## 4. Non-Functional Requirements

### 4.1 Performance

- The system should support efficient model inference.
- The dashboard should display experiment results without unnecessary delays.
- The model should be optimized for resource-constrained environments.
- Fault-injection experiments should support repeatable configurations.

### 4.2 Reliability

- The original trained model must remain unchanged during experiments.
- Experimental configurations and results must be recorded.
- Model corruption should be reproducible using controlled random seeds.
- Failed experiments should not overwrite previously saved results.

### 4.3 Usability

- The React dashboard should have a clear and intuitive interface.
- Experimental results should be easy to understand.
- Performance comparisons should use appropriate visualizations.
- Error messages should explain failed operations.

### 4.4 Maintainability

- Python components should be organized into separate modules.
- Frontend and backend components should be maintained independently.
- API endpoints should follow consistent naming conventions.
- Project documentation should be maintained throughout development.

---

## 5. Technology Requirements

| Component | Technology |
|---|---|
| Programming language | Python |
| Machine learning | PyTorch |
| Model architecture | MobileNet |
| Model quantization | INT8 quantization |
| Fault injection | NumPy |
| Image processing | OpenCV |
| Data analysis | Pandas |
| Model evaluation | Scikit-learn |
| Visualization | Matplotlib |
| Backend | FastAPI |
| Frontend | React |
| Frontend language | JavaScript or TypeScript |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Mapping | React Leaflet |
| Version control | Git and GitHub |
| Development environment | Visual Studio Code |

---

## 6. API Requirements

The FastAPI backend should expose endpoints for communication with the React application.

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/health` | GET | Check backend availability |
| `/api/model/info` | GET | Retrieve model information |
| `/api/detect` | POST | Analyze an image |
| `/api/experiments` | GET | Retrieve experiment history |
| `/api/experiments/run` | POST | Start a fault-injection experiment |
| `/api/experiments/results` | GET | Retrieve experimental results |
| `/api/protection/compare` | POST | Compare protection techniques |

These endpoints are proposed interfaces and will be refined during development.


## 7. Expected Deliverables

At the completion of the project, the expected deliverables are:

1. A trained MobileNet wildfire detection model.
2. An INT8 quantized model.
3. A configurable radiation fault-injection simulator.
4. Implementations of weight clipping and redundancy.
5. Experimental performance comparisons.
6. A Python FastAPI backend.
7. A React-based monitoring dashboard.
8. Technical documentation and research findings.

---

## 8. Long-Term Vision

The long-term vision is to investigate how machine learning systems can operate reliably in radiation-prone space environments.

By combining lightweight machine learning, software-based fault simulation, and fault-tolerant computing techniques, this project aims to demonstrate a possible approach to building more reliable intelligent satellite systems for environmental monitoring.

---

**Project Author:** Daryan Wynter

**Project Focus:** Artificial Intelligence, Space Technology, Machine Learning, Edge AI, Radiation Effects, Fault-Tolerant Computing, and Wildfire Detection.
