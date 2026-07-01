# Deployment Guide

## Backend ke Hugging Face Spaces

1. Create a new Docker Space on Hugging Face.
2. Upload this repository to the Space.
3. Wait for the Docker build to finish.
4. Open the public URL of the Space.

### Required files
- app.py
- feature_extraction.py
- requirements.txt
- Dockerfile
- yoga_mlp.onnx
- outputs/scaler.pkl
- label_map.json
- yolov8s-pose.pt

## Frontend ke Vercel

1. Create a new Vercel project.
2. Import this repository.
3. Set the backend URL to your Hugging Face Space URL.
4. Deploy.
