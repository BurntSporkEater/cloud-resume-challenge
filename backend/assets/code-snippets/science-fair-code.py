import json
from pathlib import Path
import pandas as pd
from ultralytics import YOLO

class ObstacleDetector:
    def __init__(self):
        self.model = None
        self.threshold = 0.5
        self.baseDir = Path('data')

        self.validExts = {
            '.jpg', '.jpeg', '.png', '.bmp', '.tiff', '.tif',
            '.webp', '.heic', '.dng', '.mpo', '.pfm'
        }

        self.results = {
            'car': {'detected': 0, 'missed': 0, 'trials': []},
            'bicycle': {'detected': 0, 'missed': 0, 'trials': []},
            'person': {'detected': 0, 'missed': 0, 'trials': []},
            'bag': {'detected': 0, 'missed': 0, 'trials': []}
        }

        self.classMap = {
            'car': [2],
            'bicycle': [1],
            'person': [0],
            'bag': [24, 26, 28]
        }

        self.classNames = {
            24: 'backpack',
            26: 'handbag',
            28: 'suitcase'
        }

    def loadModel(self):
        self.model = YOLO('yolov8n.pt')

    def detect(self, imgPath, obstacleType):
        targetIds = self.classMap[obstacleType]
        detected = False
        maxConf = 0.0
        detectedClass = None