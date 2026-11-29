
const vehicleSelect = document.getElementById("vehicle");
const locationInput = document.getElementById("location");
const messageInput = document.getElementById("message");
const micButton = document.getElementById("micButton");
const sendButton = document.getElementById("sendButton");
const statusText = document.getElementById("status");
const alertsContainer = document.getElementById("alerts");
const soundButton = document.getElementById("soundButton");

let displayedAlerts = new Set();
let voiceWarningsEnabled = false;

// Enable voice warnings
soundButton.addEventListener("click", () => {
    voiceWarningsEnabled = true;
    soundButton.textContent = "🔊 Voice Warnings Enabled";
    soundButton.disabled = true;

    speak("RoadSaathi voice warnings are enabled.");
});

// Text to speech
function speak(message) {
    if (!voiceWarningsEnabled || !("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-IN";
    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);
}

// Speech recognition
const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
        statusText.textContent = "Listening... Speak now.";
        micButton.textContent = "🎙️ Listening...";
    };

    recognition.onresult = (event) => {
        messageInput.value = event.results[0][0].transcript;
        statusText.textContent = "Voice converted to text successfully.";
    };

    recognition.onerror = (event) => {
        statusText.textContent = "Voice error: " + event.error;
    };

    recognition.onend = () => {
        micButton.textContent = "🎤 Speak";
    };

} else {
    micButton.disabled = true;
    micButton.textContent = "Voice Not Supported";
}

// Start microphone
micButton.addEventListener("click", () => {
    if (recognition) {
        recognition.start();
    }
});

// Send road alert
sendButton.addEventListener("click", async () => {
    const vehicle = vehicleSelect.value;
    const location = locationInput.value.trim();
    const message = messageInput.value.trim();

    if (!location || !message) {
        statusText.textContent =
            "Please enter both location and road hazard.";
        return;
    }

    sendButton.disabled = true;
    sendButton.textContent = "Sending...";

    try {
        const response = await fetch("/api/reports", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                vehicle,
                location,
                message
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to send alert");
        }

        statusText.textContent =
            "✅ " + result.hazard + " alert shared successfully!";

        messageInput.value = "";

        await loadAlerts();

    } catch (error) {
        statusText.textContent = "Error: " + error.message;
    } finally {
        sendButton.disabled = false;
        sendButton.textContent = "Send Alert →";
    }
});

// Display incoming alerts
function displayAlerts(reports) {
    if (reports.length === 0) {
        alertsContainer.innerHTML = `
            <div class="empty-state">
                <span>🛣️</span>
                <p>No road alerts received yet.</p>
            </div>
        `;
        return;
    }

    alertsContainer.innerHTML = "";

    reports.forEach(report => {
        const card = document.createElement("div");
        card.className = "alert-item";

        const title = document.createElement("h3");
        title.textContent = "🚨 " + report.hazard;

        const message = document.createElement("p");
        message.textContent = report.message;

        const location = document.createElement("p");
        location.textContent = "📍 " + report.location;

        const vehicle = document.createElement("p");
        vehicle.textContent = "Reported by: " + report.vehicle;

        const time = document.createElement("div");
        time.className = "alert-time";
        time.textContent =
            "Reported: " + new Date(report.created_at).toLocaleString();

        card.append(title, message, location, vehicle, time);
        alertsContainer.appendChild(card);

        if (!displayedAlerts.has(report.id)) {
            displayedAlerts.add(report.id);

            speak(
                "Road safety alert. " +
                report.hazard +
                " reported at " +
                report.location
            );
        }
    });
}

// Get alerts from another vehicle
async function loadAlerts() {
    const vehicle = vehicleSelect.value;

    try {
        const response = await fetch(
            "/api/reports?vehicle=" + encodeURIComponent(vehicle)
        );

        if (!response.ok) {
            throw new Error("Unable to load alerts");
        }

        const reports = await response.json();
        displayAlerts(reports);

    } catch (error) {
        console.error("Alert loading error:", error);
        statusText.textContent = "Unable to connect to server.";
    }
}

// Refresh when vehicle changes
vehicleSelect.addEventListener("change", () => {
    displayedAlerts.clear();
    loadAlerts();
});

// Refresh incoming alerts every 3 seconds
loadAlerts();
setInterval(loadAlerts, 3000);
