# VisionAI™ - Browser-Based AI Object Detection

![Status](https://img.shields.io/badge/Status-Active-brightgreen) ![Version](https://img.shields.io/badge/Version-1.0.0-blue) ![Author](https://img.shields.io/badge/Author-Tanishka%20Raj-purple)

VisionAI™ is a high-performance, privacy-first web application that uses browser-side machine learning to perform **real-time object detection** directly in your browser — no backend processing, no data leaves your device.

## 👩‍💻 Author
**Tanishka Raj**  
Developed as an academic and professional project to demonstrate client-side machine learning, real-time computer vision, and modern SPA architecture using vanilla JavaScript and TensorFlow.js.

## 🚀 Key Features

- **Zero-Trust Architecture:** 100% client-side inference — no media streams or metadata ever leave the host device.
- **Hardware Acceleration:** Leverages TensorFlow.js (via `ml5.js`) with WebGL for rapid GPU-accelerated inference.
- **Dynamic FPS Control:** Adjust target frame rate to optimize GPU/CPU usage on any device.
- **Multi-Class Detection:** Powered by COCO-SSD — detects up to 80 object classes simultaneously.
- **Dark/Light Mode:** Persistent theme switching via `localStorage`.

## 🛠️ Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vanilla JS, HTML5 Canvas API, CSS3 Variables |
| Machine Learning | ml5.js, TensorFlow.js, COCO-SSD |
| Backend (local dev) | Node.js, Express (static file server only) |

## 📦 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.

### Run the Project

```cmd
:: Start server and open browser automatically
manage.bat start

:: Check server status
manage.bat status

:: Stop the server
manage.bat stop
```

The app will open at **http://localhost:8080**

## 📄 Credits & Libraries
- [ml5.js](https://ml5js.org/) — Machine Learning framework wrapper for TensorFlow.js
- [Inter Font](https://fonts.google.com/specimen/Inter) by Google Fonts
- [COCO-SSD](https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd) — Pre-trained object detection model
