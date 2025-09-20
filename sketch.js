
let video;
let poseNet;
let poses = [];
let singlePose;
let skeleton;
let glasses_img;
let statusP;

function preload() {
  // Preload glasses image
  glasses_img = loadImage('images/glassessbg.png');
  alarmSound = loadSound('sounds/alarm_sound.mp3'); // Load alarm sound

}

function setup() {
  let canvas = createCanvas(640, 480);
  canvas.parent(document.querySelector('.camera-frame')); // Assuming HTML has a div.camera-frame

  video = createCapture(VIDEO);
  video.size(width, height);
  video.hide();

  // Posture status element
  statusP = select('#postureStatus'); // Assuming HTML has <p id="postureStatus"></p>

  // Load PoseNet
  poseNet = ml5.poseNet(video, () => {
    statusP.html('Posture model loaded. 📸');
  });

  // Listen for poses
  poseNet.on('pose', results => {
    console.log("Local results:", results);
    poses = results;
    if (poses.length > 0) {
      singlePose = poses[0].pose;
      skeleton = poses[0].skeleton;
      detectPosture(); // Call posture check
    }
  });
}

function draw() {
  background(0);
  image(video, 0, 0, width, height);

  if (singlePose) {
    drawKeypoints();
    drawSkeleton();
    drawGlasses();
  }
}

// Draw keypoints
function drawKeypoints() {
  for (let i = 0; i < singlePose.keypoints.length; i++) {
    let keypoint = singlePose.keypoints[i];
    if (keypoint.score > 0.2) {
      fill(255, 0, 0);
      noStroke();
      ellipse(keypoint.position.x, keypoint.position.y, 10, 10);
    }
  }
}

// Draw skeleton lines
function drawSkeleton() {
  stroke(255, 255, 255);
  strokeWeight(2);
  for (let i = 0; i < skeleton.length; i++) {
    let [partA, partB] = skeleton[i];
    line(partA.position.x, partA.position.y, partB.position.x, partB.position.y);
  }
}

function detectPosture() {
  let leftShoulder = singlePose.leftShoulder;
  let rightShoulder = singlePose.rightShoulder;

  let shoulderDiff = abs(leftShoulder.y - rightShoulder.y);

  if (shoulderDiff > 30) {
    statusP.html("Posture: Bad ❌");
    statusP.style("color", "red");

    if (!alarmSound.isPlaying()) {
      alarmSound.play();
    }
  } else {
    statusP.html("Posture: Good ✅");
    statusP.style("color", "green");

    if (alarmSound.isPlaying()) {
      alarmSound.stop();
    }
  }
}


// Draw glasses between eyes
function drawGlasses() {
  let leye = singlePose.leftEye;
  let reye = singlePose.rightEye;

  if (leye && reye) {
    let glassesWidth = dist(leye.x, leye.y, reye.x, reye.y) * 2;
    let glassesHeight = glassesWidth / 2;
    let centerX = (leye.x + reye.x) / 2;
    let centerY = (leye.y + reye.y) / 2;

    image(glasses_img, (centerX - glassesWidth / 2)-6, (centerY - glassesHeight / 2)+10, glassesWidth + 15, glassesHeight - 10);
  }
}
