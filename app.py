import os
import json
import pickle
import base64
from io import BytesIO
import numpy as np
from PIL import Image
from flask import Flask, request, jsonify, render_template, send_from_directory
import onnxruntime as ort
from ultralytics import YOLO

# Import feature extraction function
from feature_extraction import extract_features

app = Flask(__name__, static_folder='static', template_folder='templates')

# Paths
BASE_DIR = os.path.abspath(os.path.dirname(__file__))
SCALER_PATH = os.path.join(BASE_DIR, 'outputs', 'scaler.pkl')
ONNX_MODEL_PATH = os.path.join(BASE_DIR, 'yoga_mlp.onnx')
LABEL_MAP_PATH = os.path.join(BASE_DIR, 'label_map.json')
YOLO_MODEL_PATH = os.path.join(BASE_DIR, 'yolov8s-pose.pt')

# Cache loaded models
yolo_model = None
onnx_session = None
scaler = None
label_map = None

def load_models():
    global yolo_model, onnx_session, scaler, label_map
    if yolo_model is None:
        print("Loading YOLOv8-pose...")
        yolo_model = YOLO(YOLO_MODEL_PATH)
    if onnx_session is None:
        print("Loading ONNX Model...")
        onnx_session = ort.InferenceSession(ONNX_MODEL_PATH)
    if scaler is None:
        print("Loading Scaler...")
        with open(SCALER_PATH, 'rb') as f:
            scaler = pickle.load(f)
    if label_map is None:
        print("Loading Label Map...")
        with open(LABEL_MAP_PATH, 'r') as f:
            label_map = json.load(f)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Ensure models are loaded
        load_models()
        
        # Check if files or json base64
        if 'file' in request.files:
            file = request.files['file']
            img = Image.open(file.stream).convert('RGB')
        elif request.json and 'image' in request.json:
            img_data = request.json['image']
            if ',' in img_data:
                img_data = img_data.split(',')[1]
            img_bytes = base64.b64decode(img_data)
            img = Image.open(BytesIO(img_bytes)).convert('RGB')
        else:
            return jsonify({'success': False, 'error': 'Gambar tidak terdeteksi dalam request.'}), 400

        # Get image dimensions
        width, height = img.size

        # Run YOLOv8-pose detection
        results = yolo_model(img, verbose=False)

        if (
            len(results) == 0
            or results[0].keypoints is None
            or len(results[0].keypoints.data) == 0
        ):
            return jsonify({'success': False, 'error': 'Pose tidak terdeteksi. Pastikan seluruh tubuh Anda terlihat di kamera.'})

        # Get keypoints and bounding box of the first person detected
        raw_kpts = results[0].keypoints.data[0].cpu().numpy()
        
        # Bounding box
        bbox = [0, 0, 0, 0]
        if results[0].boxes is not None and len(results[0].boxes.xyxy) > 0:
            bbox = results[0].boxes.xyxy[0].cpu().numpy().tolist()

        # Extract features (expects (17, 3) where columns are [x, y, confidence])
        features = extract_features(raw_kpts)
        if features is None:
            return jsonify({'success': False, 'error': 'Gagal mengekstrak fitur pose tubuh. Pastikan bahu dan pinggul Anda terlihat.'})

        # Scale features
        scaled_features = scaler.transform(features.reshape(1, -1)).astype(np.float32)

        # Run ONNX inference
        onnx_input_name = onnx_session.get_inputs()[0].name
        onnx_output_name = onnx_session.get_outputs()[0].name
        outputs = onnx_session.run(
            [onnx_output_name],
            {onnx_input_name: scaled_features}
        )
        logits = outputs[0]

        # Calculate softmax probabilities
        exp = np.exp(logits - np.max(logits, axis=1, keepdims=True))
        probs = exp / np.sum(exp, axis=1, keepdims=True)

        pred_idx = int(np.argmax(probs, axis=1)[0])
        confidence = float(probs[0][pred_idx])

        predicted_label = label_map.get(str(pred_idx), "Unknown")

        # Prepare class probabilities for details panel
        class_probabilities = {}
        for idx_str, name in label_map.items():
            class_probabilities[name] = float(probs[0][int(idx_str)])

        # Return response
        return jsonify({
            'success': True,
            'prediction': predicted_label,
            'confidence': confidence,
            'bbox': bbox,
            'keypoints': raw_kpts.tolist(), # list of [x, y, conf]
            'orig_shape': [height, width],
            'class_probabilities': class_probabilities
        })

    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({'success': False, 'error': f"Terjadi kesalahan sistem: {str(e)}"}), 500

if __name__ == '__main__':
    # Initial pre-load of models
    try:
        load_models()
    except Exception as e:
        print(f"Warning: Could not pre-load models: {e}")
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 7860)))
