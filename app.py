
from flask import Flask, render_template, request, jsonify
import sqlite3
from datetime import datetime, timezone

app = Flask(__name__)

DATABASE = "roadsaathi.db"


def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with get_db() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS reports (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                vehicle TEXT NOT NULL,
                message TEXT NOT NULL,
                location TEXT NOT NULL,
                hazard TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)


def detect_hazard(message):
    message = message.lower()

    if any(word in message for word in ["accident", "crash", "collision"]):
        return "Accident"
    if any(word in message for word in ["pothole", "hole", "damaged road"]):
        return "Pothole"
    if any(word in message for word in ["traffic", "jam", "congestion"]):
        return "Heavy Traffic"
    if any(word in message for word in ["blocked", "road block", "diversion"]):
        return "Road Block"
    if any(word in message for word in ["ambulance", "emergency"]):
        return "Emergency"

    return "General Road Alert"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/reports", methods=["POST"])
def create_report():
    data = request.get_json(silent=True) or {}

    vehicle = data.get("vehicle", "").strip()
    message = data.get("message", "").strip()
    location = data.get("location", "").strip()

    if vehicle not in ["Vehicle A", "Vehicle B"]:
        return jsonify({"error": "Invalid vehicle"}), 400

    if not message or not location:
        return jsonify({"error": "Message and location are required"}), 400

    hazard = detect_hazard(message)
    created_at = datetime.now(timezone.utc).isoformat()

    with get_db() as conn:
        cursor = conn.execute("""
            INSERT INTO reports
            (vehicle, message, location, hazard, created_at)
            VALUES (?, ?, ?, ?, ?)
        """, (vehicle, message, location, hazard, created_at))

        report_id = cursor.lastrowid

    return jsonify({
        "success": True,
        "id": report_id,
        "hazard": hazard,
        "message": "Road alert shared successfully"
    }), 201


@app.route("/api/reports", methods=["GET"])
def get_reports():
    vehicle = request.args.get("vehicle", "").strip()

    if vehicle not in ["Vehicle A", "Vehicle B"]:
        return jsonify({"error": "Invalid vehicle"}), 400

    with get_db() as conn:
        rows = conn.execute("""
            SELECT id, vehicle, message, location, hazard, created_at
            FROM reports
            WHERE vehicle != ?
            ORDER BY id DESC
            LIMIT 50
        """, (vehicle,)).fetchall()

    return jsonify([dict(row) for row in rows])


@app.route("/api/health")
def health():
    return jsonify({"status": "RoadSaathi AI is running"})


init_db()

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
