import sys
from pathlib import Path
from ultralytics import YOLO

BASE_DIR = Path(__file__).resolve().parent

model = YOLO(
    BASE_DIR / "runs" / "detect" / "train" / "weights" / "best.pt"
)
image_path = sys.argv[1]

results = model.predict(
    source=image_path,
    conf=0.25,
    save=False,
    verbose=False
)

result = results[0]

if len(result.boxes) == 0:
    print("No Detection")
    print("0")
    sys.exit()

cls = int(result.boxes.cls[0])
confidence = float(result.boxes.conf[0])

classes = model.names

prediction = classes[cls]

print(prediction)
print(round(confidence * 100, 2))