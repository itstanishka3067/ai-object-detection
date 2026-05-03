document.getElementById("ai").addEventListener("change", toggleAi)
document.getElementById("fps").addEventListener("input", changeFps)

const video = document.getElementById("video");
const c1 = document.getElementById('c1');
const ctx1 = c1.getContext('2d');
var cameraAvailable = false;
var aiEnabled = false;
var fps = 16;

/* Setting up the constraint */
var facingMode = "user"; // Changed to 'user' to ensure it works on laptops/PCs
var constraints = {
    audio: false,
    video: {
        facingMode: facingMode
    }
};

/* Stream it to video element */
camera();
function camera() {
    if (!cameraAvailable) {
        console.log("camera")
        navigator.mediaDevices.getUserMedia(constraints).then(function (stream) {
            cameraAvailable = true;
            video.srcObject = stream;
            video.onloadedmetadata = () => {
                video.play();
            };
        }).catch(function (err) {
            cameraAvailable = false;
            if (modelIsLoaded) {
                if (err.name === "NotAllowedError") {
                    document.getElementById("loadingText").innerText = "Waiting for camera permission";
                }
            }
            setTimeout(camera, 1000);
        });
    }
}

window.onload = function () {
    timerCallback();
}

function timerCallback() {
    if (isReady()) {
        setResolution();
        ctx1.drawImage(video, 0, 0, c1.width, c1.height);
        if (aiEnabled) {
            ai();
        }
    }
    setTimeout(timerCallback, fps);
}

function isReady() {
    if (modelIsLoaded && cameraAvailable) {
        document.getElementById("loadingText").style.display = "none";
        document.getElementById("ai").disabled = false;
        return true;
    } else {
        return false;
    }
}

function setResolution() {
    if (window.screen.width < video.videoWidth) {
        c1.width = window.screen.width * 0.9;
        let factor = c1.width / video.videoWidth;
        c1.height = video.videoHeight * factor;
    } else if (window.screen.height < video.videoHeight) {
        c1.height = window.screen.height * 0.50;
        let factor = c1.height / video.videoHeight;
        c1.width = video.videoWidth * factor;
    }
    else {
        c1.width = video.videoWidth;
        c1.height = video.videoHeight;
    }
};

function toggleAi() {
    aiEnabled = document.getElementById("ai").checked;
}

function changeFps() {
    fps = 1000 / document.getElementById("fps").value;
}

function ai() {
    // Detect objects in the image element
    objectDetector.detect(c1, (err, results) => {
        // Will output bounding boxes of detected objects
        for (let index = 0; index < results.length; index++) {
            const element = results[index];
            const confidenceStr = (element.confidence * 100).toFixed(1) + "%";
            const text = `${element.label} - ${confidenceStr}`;
            
            const accentColor = "#22c55e"; // Bright Green from CSS
            const textBgHeight = 18;

            // Draw clean bounding box
            ctx1.beginPath();
            ctx1.lineWidth = 2;
            ctx1.strokeStyle = accentColor;
            ctx1.shadowBlur = 0;
            ctx1.rect(element.x, element.y, element.width, element.height);
            ctx1.stroke();
            
            // Draw text background
            ctx1.font = "600 11px Inter, sans-serif";
            const textWidth = ctx1.measureText(text).width;
            ctx1.fillStyle = accentColor;
            ctx1.fillRect(element.x, element.y - textBgHeight, textWidth + 8, textBgHeight);
            
            // Draw text
            ctx1.fillStyle = "#000000";
            ctx1.fillText(text, element.x + 4, element.y - 5);
        }
    });
}