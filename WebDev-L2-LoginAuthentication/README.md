# Login Authentication System

A client-side authentication system with user registration, login validation and a protected dashboard. Built with HTML5, CSS3 and vanilla JavaScript (Approach A: front-end only with localStorage).

## Features
- Registration page with username/email and password
- Password rules: at least 8 characters and at least 1 number
- Duplicate username/email check with an error message
- Login page with a generic error message that does not reveal whether the email or the password was wrong
- Protected dashboard page: visiting it without logging in redirects to the login page
- Logout button that clears the session and returns to the login page
- Passwords are never stored in plain text: each password is hashed with SHA-256 and a random salt using the Web Crypto API
- Form validation on both pages (no empty submissions)

## Technologies
- HTML5
- CSS3
- JavaScript (vanilla), Web Crypto API, localStorage and sessionStorage

## How It Works
1. Registered users are saved in `localStorage` as `email`, `salt` and `hash`.
2. On login, the entered password is hashed with the stored salt and compared to the saved hash.
3. A successful login saves a session in `sessionStorage`, which the dashboard checks.

## Security Note
This project is for learning. A front-end only system is not secure for real applications, because all data lives in the user's browser. A real system needs a server, a database and a slow hashing algorithm such as bcrypt.

## How to Run
1. Download or clone this repository
2. Open the `WebDev-L2-LoginAuthentication` folder
3. Double-click `register.html` to open it in your browser

## Screenshots
See the `screenshots/` folder.

## Author
Asanti Nuredin Mohammed