Posture Detection using PoseNet

Overview

This project is a real-time posture detection system built using PoseNet (by Google) and the ml5.js + p5.js JavaScript libraries.
It uses a webcam feed to detect 17 keypoints of the human body, overlays a skeleton and effects (like glasses), and evaluates the user’s posture.

If bad posture is detected (e.g., uneven shoulders, forward leaning), the system triggers an alarm and displays a warning on screen.

Features

- Real-time posture detection using PoseNet
- Detects 17 body keypoints (eyes, nose, shoulders, hips, etc.)
- Draws skeleton & keypoints on the live video
- Fun glasses overlay effect on eyes
- Alarm sound when posture is bad
- Simple & interactive web-based UI.

How It Works

- Capture webcam feed using p5.js.
- Pass each frame to PoseNet via ml5.js.
- Detect 17 keypoints of the skeleton.
- Check posture → for example:
    - If shoulders are uneven or head is too forward → Bad ❌
    - Otherwise → Good ✅
- Provide feedback → show status on screen and play an alarm sound if posture is bad.


For more detailed check: https://medium.com/@amansharmaaa9313/building-a-posture-detection-system-in-the-browser-with-posenet-p5-js-ml5-js-395ae290dc60