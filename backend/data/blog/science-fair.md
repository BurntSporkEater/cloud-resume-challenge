---
name: I Got 1st Place at My School's Science Fair
handle: science-fair
date: 08-12-2026
---

I was very suprised when the annoucement came in that my partner and I won first in our category.

## What it Was About

My project focussed on the problem of crossing the road for visually impaired individuals,
 and our solution was a obstacle detection ML model.

## Code from the Project

Here is a snippet of the code for obstacle detection:

```py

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

```

## Detection Data
This is data of how accurate the model was at detecting obstacles

![](src/assets/images/SF_2025-2026_results.jpg)