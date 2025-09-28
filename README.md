Chat UI with Node.js and MySQL
📌 Overview

This project is a real-time chat interface built with HTML, CSS, and JavaScript on the frontend, and a Node.js + Express backend with a MySQL database.
It provides a simple, responsive UI for users to send and view messages, backed by persistent storage.

✨ Features

🔹 Clean and responsive chat UI (index.html, styles.css).

🔹 Frontend logic with JavaScript (script.js).

🔹 Node.js + Express backend server (server.js).

🔹 MySQL database integration (db.js, schema.sql).

🔹 Easy setup using package.json for dependencies.

🔹 Structured schema for messages and users.

🛠️ Tech Stack

Frontend: HTML, CSS, JavaScript

Backend: Node.js, Express.js

Database: MySQL

Package Manager: npm

⚙️ Installation & Setup
1. Clone the repository
git clone https://github.com/your-username/chat-ui.git
cd chat-ui

2. Install dependencies
npm install

3. Set up the database

Import the schema file into your MySQL server:

mysql -u your_username -p your_database < schema.sql


Configure database credentials in db.js.

4. Run the server
node server.js


Server will start at:
👉 http://localhost:3000

📂 Project Structure
chat-ui/
│── index.html        # Main frontend file
│── styles.css        # Styling for chat UI
│── script.js         # Frontend JS logic
│── server.js         # Node.js backend server
│── db.js             # Database connection setup
│── schema.sql        # SQL schema for tables
│── package.json      # Project dependencies & scripts

🚀 Usage

Open http://localhost:3000 in your browser.

Use the chat interface to send and view messages.

Messages are stored in MySQL for persistence.

📖 Future Improvements

Add authentication (login/signup).

Enable multiple chat rooms.

WebSocket support for real-time messaging.

Docker setup for easy deployment.
