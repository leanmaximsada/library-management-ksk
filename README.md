# Library Management System

## Overview
This project is a full-stack Library Management System that facilitates the management of library operations. The system is built using Node.js for the backend and React for the frontend.

## Features
- **Add Books**: Manage and track the inventory of books within the library system.
- **View Books**: Displays the books in two different formats; list view and grid view.
  
## Getting Started
### Prerequisites
- Node.js
- npm (Node Package Manager)

### Installation
1. Clone the repository:
```
git clone https://github.com/leanmaximsada/library-management-ksk.git
```
2. Navigate to the `node-backend` directory:
```
cd node-backend
```
3. Install the necessary packages:
```
npm install
```
4. Start the backend server:
```
node app.js
```
5. Navigate to the `react-frontend` directory in a new terminal window:
```
cd ../react-frontend
```
6. Install the required packages for the frontend:
```
npm install
```
7. Start the frontend application:
```
npm start
```

## Usage
After starting both the backend and frontend, open your web browser and navigate to `http://localhost:3000` to access the Library Management System.

## Environment Configuration

Create a `.env` file inside `node-backend` to configure database credentials and the password-reset integration. In addition to the existing PostgreSQL variables, the following keys enable the Telegram-based admin password reset flow:

- `JWT_SECRET` – secret used to sign auth tokens.
- `TELEGRAM_BOT_TOKEN` – the HTTP API token for your Telegram bot (created via [@BotFather](https://t.me/BotFather)).
- `TELEGRAM_DEFAULT_CHAT_ID` – fallback chat ID that will receive reset codes if an admin profile is missing a Telegram chat ID.
- `PASSWORD_RESET_TTL_MINUTES` – optional override for how long (in minutes) a reset code remains valid. Defaults to `10`.

Each admin profile now stores a phone number and an optional Telegram chat ID. To let a specific admin receive reset codes directly, have them start a conversation with your bot and capture the `chat_id` from Telegram (for example, via a simple bot command or by inspecting bot updates). Add that value to the admin record in **Settings → Admin Management**. When an admin uses “Forgot password?” on the login page, the backend verifies their phone number and sends a Telegram message with a one-time code they can use to set a new password.

## Contributing
Contributions are welcome! For major changes, please open an issue first to discuss what you would like to change.

## License
This project is licensed under the MIT License.

## Acknowledgments
- This project is inspired by the need for efficient library management in educational and public libraries.
