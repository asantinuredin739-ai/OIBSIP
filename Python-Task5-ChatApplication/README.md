# Chat Application (Beginner Tier)

A two-user (or more) command-line chat application built with Python sockets and threading. One server accepts connections, and clients exchange messages in real time.

## Features
- `server.py` listens for incoming client connections
- `client.py` connects to the server
- Real-time, two-way message exchange between connected clients
- Every message has a timestamp prefix, for example `[14:35] Alice: Hello`
- Notices when a user joins or leaves the chat
- Graceful disconnection: the other clients are told when someone leaves
- Runs on one computer using localhost (127.0.0.1)

## Technologies
- Python 3
- `socket`, `threading` and `datetime` modules

## How to Run
1. Open a terminal in this folder and start the server:
   `py server.py`
2. Open a second terminal and start a client:
   `py client.py`
3. Open a third terminal and start another client.
4. Type a name in each client, then type messages and press Enter.
5. Type `/quit` to leave the chat. Press Ctrl+C in the server terminal to stop the server.

## Example Output
```
[14:35] * Asanti joined the chat *
[14:35] Asanti: Hello
[14:36] Friend: Hi Asanti
[14:37] * Asanti left the chat *
```

## Security Note
Messages are sent as plain text and are not encrypted. This project is for learning on localhost only.

## Screenshots
See the `screenshots/` folder.

## Author
Asanti Nuredin Mohammed