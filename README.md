# Resident Hub (RA Management System)

Resident Hub is a web application designed to help Resident Assistants track residents, rooms, and notes in one system.  
It simplifies resident check-ins, documentation, and organization while reducing manual paperwork.

As a Resident Assistant, I needed a simple tool to track resident information and notes efficiently.

# Possible Future Improvements
- Edit notes inline
- Resident check-ins & follow-ups
- Authentication (RA login)
- Analytics dashboard
- Deploy with Docker or Render
- Prettier UI

# Features
- Add, view, and delete residents
- Track hall and room assignments
- Store notes for each resident
- Persistent storage using SQLite
- Simple, clean web interface for fast daily use

# Tech Stack
- **Backend:** Python, Flask
- **Database:** SQLite
- **Frontend:** HTML, CSS, JavaScript
- **Version Control:** Git, GitHub

## 📂 Project Structure
RA-RESIDENT_HUB/
│
├── app.py
├── backend/
│ └── residents.db
├── templates/
│ └── index.html
├── static/
│ └── app.js
└── README.md