import os
import socket
import threading

HOST = "127.0.0.1"
PORT = 5555


def receive_messages(sock):
    """Print every message that arrives from the server."""
    reader = sock.makefile("r", encoding="utf-8")
    try:
        for line in reader:
            print("\r" + line.rstrip())
    except (OSError, ValueError):
        pass
    print("\nDisconnected from the server.")
    os._exit(0)


def main():
    print("=== Chat Client ===")
    name = ""
    while name == "":
        name = input("Enter your name: ").strip()

    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    try:
        sock.connect((HOST, PORT))
    except ConnectionRefusedError:
        print("Error: could not connect. Start server.py first.")
        return

    sock.sendall((name + "\n").encode("utf-8"))
    print("Connected! Type a message and press Enter. Type /quit to leave.\n")

    thread = threading.Thread(target=receive_messages, args=(sock,), daemon=True)
    thread.start()

    try:
        while True:
            text = input()
            if text.strip().lower() == "/quit":
                break
            if text.strip() == "":
                continue
            sock.sendall((text + "\n").encode("utf-8"))
    except (KeyboardInterrupt, EOFError, OSError):
        pass
    finally:
        sock.close()
        print("You left the chat.")


if __name__ == "__main__":
    main()