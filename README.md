# VisionAI™ - Browser-Based Object Detection

![Status](https://img.shields.io/badge/Status-Active-brightgreen) ![Version](https://img.shields.io/badge/Version-1.0.0-blue)

VisionAI™ is a high-performance, privacy-first web application that utilizes edge-computing to perform real-time object detection directly within your web browser. Built to ensure complete data security, the application streams media from your device's camera and executes complex neural network inferences locally without any backend processing.

## 🚀 Key Engineering Features

- **Zero-Trust Architecture:** 100% client-side inference guarantees that no media streams or metadata ever leave the host device.
- **Hardware Acceleration:** Leverages TensorFlow.js (via `ml5.js`) to utilize WebGL for rapid matrix multiplications.
- **Dynamic Optimization:** Built-in RequestAnimationFrame throttling allows users to adjust target frame rates (FPS) to optimize GPU/CPU consumption.
- **Multi-Class Detection:** Powered by the robust COCO-SSD architecture, capable of identifying up to 80 simultaneous object classes.

## 🛠️ Technology Stack

- **Frontend:** Vanilla JavaScript, HTML5 Canvas API, CSS3 Variables (SPA Architecture)
- **Machine Learning:** `ml5.js`, TensorFlow.js, COCO-SSD Model
- **Backend:** Python 3 (built-in `http.server` for lightweight live deployment)

## 📦 Getting Started

### Prerequisites
- Python 3 installed on your local machine.

### Installation & Execution
You can easily spin up the environment using the native Windows Management script provided.

```cmd
:: Start the server and automatically open the browser
manage.bat start

:: Check if the server is running
manage.bat status

:: Stop the server safely
manage.bat stop
```

## 👩‍💻 Author
**Tanishka Raj**
Developed as a professional engineering project to demonstrate client-side machine learning capabilities, fluid UI/UX design, and zero-trust data architectures.

## 📄 Credits & Libraries
- [ml5.js](https://ml5js.org/) for the Machine Learning framework wrapper.
- Inter Font by Google Fonts.
