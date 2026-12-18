
/* =====================================
   SPD ATM BALANCE SCANNER
   JavaScript Functionality
===================================== */

const camera = document.getElementById("camera");
const cameraBtn = document.getElementById("cameraBtn");
const cameraMessage = document.getElementById("cameraMessage");
const verifyBtn = document.getElementById("verifyBtn");
const result = document.getElementById("result");

let cameraStream = null;

// CAMERA ACTIVATION

cameraBtn.addEventListener("click", async () => {
  try {
    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {
      throw new Error("Camera is not supported.");
    }

    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "environment"
      },
      audio: false
    });

    camera.srcObject = cameraStream;
    camera.hidden = false;
    cameraMessage.hidden = true;

    cameraBtn.textContent = "Camera Active";
    cameraBtn.disabled = true;

  } catch (error) {
    cameraMessage.hidden = false;
    cameraMessage.textContent =
      "Camera unavailable. Check browser permissions and HTTPS.";
  }
});

// ACCOUNT STATUS DEMONSTRATION

verifyBtn.addEventListener("click", async () => {

  const bank = document.getElementById("bank").value;
  const consent = document.getElementById("consent").checked;

  // Validate bank selection

  if (!bank) {
    alert("Please select your bank.");
    return;
  }

  // Validate authorization

  if (!consent) {
    alert("Please authorize the demonstration request.");
    return;
  }

  // Loading state

  verifyBtn.disabled = true;
  verifyBtn.textContent = "Checking...";

  result.hidden = false;
  result.textContent = "Processing demonstration request...";

  try {

    const response = await fetch("/api/verify-demo", {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        consent: true
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Verification unavailable.");
    }

    result.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = data.status;

    const message = document.createElement("p");
    message.textContent = data.message;

    const bankInfo = document.createElement("p");
    bankInfo.textContent = "Selected institution: " + bank;

    const demoInfo = document.createElement("p");
    demoInfo.textContent = "DEMONSTRATION ONLY";

    result.append(
      heading,
      message,
      bankInfo,
      demoInfo
    );

  } catch (error) {

    result.textContent =
      error.message || "Unable to reach the server.";

  } finally {

    verifyBtn.disabled = false;
    verifyBtn.textContent = "Verify Account Status";

  }

});

// CAMERA CLEANUP

window.addEventListener("pagehide", () => {

  if (cameraStream) {

    cameraStream.getTracks().forEach(track => {
      track.stop();
    });

    cameraStream = null;
  }

});

// INITIAL APPLICATION MESSAGE

console.log("SPD ATM Balance Scanner initialized.");
console.log("Application mode: DEMONSTRATION");

