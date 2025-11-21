# Modern Next.js Calculator

A modern, intuitive calculator application built with Next.js and Vanilla CSS, featuring a glassmorphism design.

## Getting Started

To run the application locally, follow these steps:

1.  **Open your terminal** (Command Prompt, PowerShell, or Terminal).
2.  **Navigate to the project directory**:
    ```bash
    cd /Users/junyoungson/Desktop/testing
    ```
3.  **Install dependencies** (only needed the first time or if you delete `node_modules`):
    ```bash
    ./start_calculator.sh
    ```
    *Note: This script will set up the environment and start the app for you.*

4.  **Start the development server**:
    ```bash
    ./start_calculator.sh
    ```
5.  **Open the application**:
    Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **Basic Arithmetic**: Add, Subtract, Multiply, Divide.
- **Modern UI**: Glassmorphism design with animated background.
- **Responsive**: Works on different screen sizes.

## Troubleshooting

If you encounter issues starting the server:
- Ensure Node.js is installed (`node -v`).
- Try deleting `node_modules` and `.next` folder and reinstalling:
    ```bash
    rm -rf node_modules .next
    npm install
    npm run dev
    ```
