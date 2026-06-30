from pathlib import Path
import numpy as np
import tensorflow as tf
from PIL import Image
from sklearn.model_selection import train_test_split

DATASET_DIR = Path('D:/Semester8/UAS_COMPUTER_VISION/DATASET')
TRAIN_DIR = DATASET_DIR / 'TRAIN'
TEST_DIR = DATASET_DIR / 'TEST'
IMG_SIZE = (224, 224)
BATCH_SIZE = 8
SEED = 42

class_names = sorted([p.name for p in TRAIN_DIR.iterdir() if p.is_dir()])
label_to_index = {name: idx for idx, name in enumerate(class_names)}
print('classes:', class_names)


def load_images(base_dir):
    images, labels = [], []
    for class_name in class_names:
        class_dir = base_dir / class_name
        if not class_dir.exists():
            continue
        for image_file in sorted(class_dir.iterdir()):
            if not image_file.is_file():
                continue
            try:
                with Image.open(image_file) as img:
                    rgb_img = img.convert('RGB')
                    resized = rgb_img.resize(IMG_SIZE)
                    arr = np.array(resized, dtype=np.float32) / 255.0
                    images.append(arr)
                    labels.append(label_to_index[class_name])
            except Exception:
                continue
    return np.array(images, dtype=np.float32), np.array(labels, dtype=np.int32)

x_train, y_train = load_images(TRAIN_DIR)
x_test, y_test = load_images(TEST_DIR)
print('train images:', x_train.shape)
print('test images:', x_test.shape)
if len(x_train) == 0 or len(x_test) == 0:
    raise SystemExit('No valid images were loaded')

x_train, x_val, y_train, y_val = train_test_split(x_train, y_train, test_size=0.2, random_state=SEED, stratify=y_train)
y_train = tf.keras.utils.to_categorical(y_train, num_classes=len(class_names))
y_val = tf.keras.utils.to_categorical(y_val, num_classes=len(class_names))
y_test = tf.keras.utils.to_categorical(y_test, num_classes=len(class_names))

train_ds = tf.data.Dataset.from_tensor_slices((x_train, y_train)).batch(BATCH_SIZE).shuffle(32).prefetch(tf.data.AUTOTUNE)
val_ds = tf.data.Dataset.from_tensor_slices((x_val, y_val)).batch(BATCH_SIZE).prefetch(tf.data.AUTOTUNE)

for x, y in train_ds.take(1):
    print('batch shape:', x.shape, y.shape)

model = tf.keras.Sequential([
    tf.keras.layers.Input(shape=(224, 224, 3)),
    tf.keras.layers.Conv2D(8, 3, activation='relu'),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(len(class_names), activation='softmax')
])
model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
history = model.fit(train_ds, validation_data=val_ds, epochs=1, verbose=0)
print('fit ok, history keys:', list(history.history.keys()))
