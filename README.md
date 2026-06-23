# Real-Time Checkbox Sync

A simple real-time checkbox synchronization project built using **Node.js**, **Express.js**, and **Socket.IO**.

This project displays multiple checkboxes on a webpage. When a user checks or unchecks any checkbox, the change is instantly reflected in all other opened browser tabs or connected clients.

---

## 🚀 Features

* Real-time checkbox updates
* Syncs checkbox state across multiple browser tabs
* Uses Socket.IO for real-time communication
* Built with Node.js and Express.js
* Simple frontend using HTML, CSS, and JavaScript
* Maintains checkbox state on the server
* New connected clients receive the latest checkbox state

---

## 📌 How It Works

1. The server is created using Express.js and Node.js HTTP module.
2. Socket.IO is attached to the server.
3. The frontend creates multiple checkboxes dynamically using JavaScript.
4. When a checkbox is checked or unchecked, the browser emits an event to the server.
5. The server receives the checkbox index and checked status.
6. The server broadcasts the updated checkbox state to all connected clients.
7. All browser tabs update the same checkbox instantly.

---

## 🧪 Example Use Case

This project is useful for understanding:

* Real-time communication
* WebSocket-based applications
* Socket.IO events
* Client-server communication
* Multi-client state synchronization

---

## 📸 Demo Idea

Open the project in two browser tabs:

```txt
Tab 1: http://localhost:8000
Tab 2: http://localhost:8000
```

Check any checkbox in Tab 1.

You will see the same checkbox checked automatically in Tab 2.

---

## 🧾 Main Concepts Practiced

* Creating an Express server
* Serving static files
* Connecting frontend with Socket.IO
* Emitting events from client to server
* Broadcasting events from server to all clients
* Managing shared state on the backend

---

## ✅ Future Improvements

* Add user names for connected clients
* Show how many users are connected
* Store checkbox state in a database
* Add reset button
* Add rooms for separate checkbox groups
* Improve UI responsiveness
* Deploy the project online


