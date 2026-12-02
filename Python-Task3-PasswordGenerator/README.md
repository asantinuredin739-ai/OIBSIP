# Random Password Generator (Beginner Tier)

A command-line Python tool that generates random passwords based on the user's choices.

## Features
- Asks for the password length (minimum 8 characters enforced)
- Lets the user choose character types: uppercase, lowercase, numbers and symbols
- Requires at least 2 character types to be selected
- Guarantees at least one character from each selected type
- Input validation for the length and for the yes/no questions
- Option to generate another password without restarting the program

## Technologies
- Python 3
- `random` and `string` modules

## How to Run
1. Install Python 3
2. Open a terminal in this folder
3. Run: `py password_generator.py` (or `python password_generator.py`)

## Example Output
```
=== Random Password Generator ===
Enter password length (minimum 8): 12
Include uppercase letters? (y/n): y
Include lowercase letters? (y/n): y
Include numbers? (y/n): y
Include symbols? (y/n): n

Your password is: aK3xT9mQp2Lz

Generate another password? (y/n): n
Goodbye! Keep your passwords safe.
```

## Note
This beginner version uses the `random` module. The Advanced tier uses the `secrets` module, which is the correct choice for real security.

## Screenshots
See the `screenshots/` folder.

## Author
Asanti Nuredin Mohammed