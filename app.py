import sqlite3
from flask import jsonify, Flask, request, render_template

app = Flask(__name__)

def get_db_connection():
    conn = sqlite3.connect("backend/residents.db")
    conn.row_factory = sqlite3.Row
    return conn

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/residents")
def get_residents():
    conn = get_db_connection()
    rows = conn.execute("SELECT * FROM residents").fetchall()
    conn.close()

    residents = []
    for row in rows:
        residents.append({
            "id": row["id"],
            "firstName": row["first_name"],
            "lastName": row["last_name"],
            "hall": row["hall"],
            "roomNumber": row["room_number"],
            "notes": row["notes"]
        })

    return jsonify(residents)

@app.route("/residents", methods=["POST"])
def add_resident():
    data = request.get_json()

    required_fields = ["firstName", "lastName", "hall", "roomNumber"]
    for field in required_fields:
        if field not in data or str(data[field]).strip() == "":
            return jsonify({"error": f"Missing or empty field: {field}"}), 400
        
    first_name = data["firstName"].strip()
    last_name = data["lastName"].strip()
    hall = data["hall"].strip()
    room_number = str(data["roomNumber"]).strip()
    notes = data.get("notes")

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        INSERT INTO residents (first_name, last_name, hall, room_number, notes)
        VALUES (?, ?, ?, ?, ?)
        """,
        (first_name, last_name, hall, room_number, notes)
    )
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()

    return jsonify({
        "id": new_id,
        "firstName": first_name,
        "lastName": last_name,
        "hall": hall,
        "roomNumber": room_number,
        "notes": notes
    }), 201

@app.route("/residents/<int:resident_id>", methods=["DELETE"])
def delete_resident(resident_id):
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM residents WHERE id = ?", (resident_id,))
    conn.commit()

    deleted_rows = cursor.rowcount

    conn.close()

    if deleted_rows == 0:
        return jsonify({"error": "Resident not found"}), 404
    
    return jsonify({"message": "Resident deleted"}), 200

if __name__ == "__main__":
    app.run(debug=True)



