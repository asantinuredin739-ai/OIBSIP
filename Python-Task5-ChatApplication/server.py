import socket
import threading
from datetime import datetime

HOST = "127.0.0.1"   # localhost: this computer only
PORT = 5555

clients = {}          # connection -> user name
lock = threading.Lock()


def timestamp():
    return datetime.now().strftime("%H:%M")


def broadcast(message, sender=None):
    """Send a message to every connected client except the sender."""
    with lock:
        for conn in list(clients):
            if conn is sender:
                continue
            try:
                conn.sendall((message + "\n").encode("utf-8"))
            except OSError:
                pass


def handle_client(conn, addr):
    name = None
    reader = conn.makefile("r", encoding="utf-8")
    try:
        name = reader.readline().strip() or "Guest"
        with lock:
            clients[conn] = name

        notice = f"[{timestamp()}] * {name} joined the chat *"
        print(notice)
        broadcast(notice, sender=conn)

        for line in reader:
            text = line.strip()
            if text == "":
                continue
            message = f"[{timestamp()}] {name}: {text}"
            print(message)
            broadcast(message, sender=conn)
    except (OSError, ValueError):
        pass
    finally:
        with lock:
            clients.pop(conn, None)
        conn.close()
        if name:
            notice = f"[{timestamp()}] * {name} left the chat *"
            print(notice)
            broadcast(notice)


def main():
    server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    server.bind((HOST, PORT))
    server.listen()
    server.settimeout(1)   # lets Ctrl+C stop the server on Windows

    print(f"Server is running on {HOST}:{PORT}. Press Ctrl+C to stop.")
    try:
        while True:
            try:
                conn, addr = server.accept()
            except socket.timeout:
                continue
            thread = threading.Thread(target=handle_client, args=(conn, addr), daemon=True)
            thread.start()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.close()


if __name__ == "__main__":
    main()