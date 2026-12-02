import random
import string


def ask_length():
    """Ask for the password length. Minimum is 8 characters."""
    while True:
        value = input("Enter password length (minimum 8): ").strip()
        try:
            length = int(value)
        except ValueError:
            print("Error: please enter a whole number, for example 12.")
            continue
        if length < 8:
            print("Error: the length must be at least 8 characters.")
            continue
        return length


def ask_yes_no(question):
    """Ask a yes/no question and return True for yes."""
    while True:
        answer = input(question + " (y/n): ").strip().lower()
        if answer in ("y", "yes"):
            return True
        if answer in ("n", "no"):
            return False
        print("Error: please type y or n.")


def choose_character_types():
    """Let the user pick character types. At least 2 must be selected."""
    while True:
        pools = []
        if ask_yes_no("Include uppercase letters?"):
            pools.append(string.ascii_uppercase)
        if ask_yes_no("Include lowercase letters?"):
            pools.append(string.ascii_lowercase)
        if ask_yes_no("Include numbers?"):
            pools.append(string.digits)
        if ask_yes_no("Include symbols?"):
            pools.append("!@#$%^&*()-_=+[]{};:,.<>?")

        if len(pools) >= 2:
            return pools
        print("Error: please select at least 2 character types. Try again.\n")


def generate_password(length, pools):
    """Build a password that has at least one character from each chosen type."""
    # one guaranteed character from every selected type
    password = [random.choice(pool) for pool in pools]

    # fill the rest from all selected characters together
    all_characters = "".join(pools)
    while len(password) < length:
        password.append(random.choice(all_characters))

    random.shuffle(password)
    return "".join(password)


def main():
    print("=== Random Password Generator ===")
    while True:
        length = ask_length()
        pools = choose_character_types()
        password = generate_password(length, pools)

        print("\nYour password is: " + password + "\n")

        if not ask_yes_no("Generate another password?"):
            print("Goodbye! Keep your passwords safe.")
            break
        print()


if __name__ == "__main__":
    main()