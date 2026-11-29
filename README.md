# RoadSaathi AI 🚗
### Voice-First Vehicle-to-Vehicle Road Safety System

## About the Project

RoadSaathi AI is a project I developed to explore how vehicles could share important road safety information with each other.

While driving, people may come across accidents, potholes, traffic jams or roadblocks. Sometimes, other drivers approaching the same location have no information about these situations.

I wanted to build a simple solution where one vehicle can report a road hazard and another vehicle can receive that information through a voice-enabled alert system.

The current version is a working prototype that demonstrates this communication process using two simulated vehicles.

## Why I Built This

Imagine driving towards a road where an accident has just happened. If another driver could quickly share that information with you, it might help you slow down and drive more carefully.

This is the idea behind RoadSaathi AI.

My goal is to make sharing road hazard information simple, especially when typing is inconvenient for drivers.

## How It Works

The application uses two simulated vehicles:

- **Vehicle A:** Reports a road hazard using voice or text.
- **RoadSaathi AI:** Processes the report, identifies the hazard type and saves it.
- **Vehicle B:** Receives the reported information on its dashboard.
- **Voice Alert:** Reads the incoming warning aloud when enabled.

For example, Vehicle A can report:

"Accident ahead near Madhapur. Please drive slowly."

Vehicle B can then receive the accident alert through the application.

## Features

- Voice-based road hazard reporting.
- Text input for submitting alerts.
- Speech-to-text using the browser's Web Speech API.
- Automatic identification of common hazard categories.
- Sharing alerts between simulated vehicles.
- Automatic refresh of incoming alerts.
- Voice announcements for received warnings.
- SQLite database for storing reports.
- Simple, responsive web interface.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Application logic |
| Flask | Backend development |
| SQLite | Storing road hazard reports |
| HTML | Webpage structure |
| CSS | User interface design |
| JavaScript | Frontend functionality |
| Web Speech API | Voice recognition |
| SpeechSynthesis API | Voice announcements |
| Git & GitHub | Version control and source code hosting |

## Project Structure

```text
RoadSaathi-AI/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```

## Run the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-GITHUB-USERNAME/RoadSaathi-AI.git
cd RoadSaathi-AI
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

### 3. Activate it

For Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### 4. Install the required packages

```bash
pip install -r requirements.txt
```

### 5. Run the application

```bash
python app.py
```

### 6. Open it in your browser

```text
http://127.0.0.1:5000
```

## How to Test It

You can test the communication using two browser tabs.

1. Open RoadSaathi AI in both tabs.
2. Select Vehicle A in the first tab.
3. Select Vehicle B in the second tab.
4. Submit a road hazard from Vehicle A.
5. Check whether the alert appears in Vehicle B.
6. Enable voice warnings to hear the incoming alert.

Try different reports such as accidents, potholes and traffic congestion.

## Current Limitations

This is an early-stage prototype built to demonstrate the main idea.

At present, Vehicle A and Vehicle B are simulated through the web application. It does not yet connect to actual vehicles, GPS devices or dedicated V2V communication hardware.

The application uses a shared backend to demonstrate how road reports can be passed between vehicles.

## What I Would Like to Improve Next

There is a lot more that can be added to this project in the future.

Some improvements I would like to explore are:

- GPS-based vehicle location.
- A map showing reported road hazards.
- Support for Indian regional languages.
- More accurate hazard detection.
- Real-time communication between connected devices.
- Mobile application support.
- Integration with actual vehicle communication technologies.

## Project Details

- **Project:** RoadSaathi AI
- **Category:** Public Infrastructure & Civic Services
- **Type:** Working Software Prototype
- **Challenge:** BharatG Innovation Challenge – Round 2
- **Status:** Prototype Development

## Demo and Source Code
Live Demo: https://roadsaathi-ai.onrender.com
GitHub Repository: https://github.com/SaiKiranGandham/RoadSaathi-AI

---

*RoadSaathi AI is my attempt to explore a simple idea: sharing the right road information at the right time can help drivers make safer decisions.*

RoadSaathi AI – Your Voice. Their Warning. Safer Roads.