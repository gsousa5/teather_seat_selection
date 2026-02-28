# 🎬 Cinema Seat Selector

A dynamic, front-end web interface for movie theater seat reservations. This project focuses on a modern dark-mode aesthetic, strict layout symmetry, and comprehensive accessibility standards, ensuring a seamless user experience across all devices.

## 📋 Table of Contents
1. [About the Project](#-about-the-project)
2. [Key Features](#-key-features)
3. [Technologies](#-technologies)
4. [Installation & Setup](#-installation--setup)
5. [Usage](#-usage)
6. [Project Structure](#-project-structure)
7. [How to Contribute](#-how-to-contribute)
8. [License](#-license)

## 💡 About the Project

This application provides a visual interface for users to select cinema seats. It dynamically renders the seating grid, manages seat states (Available, Selected, Occupied), and calculates selections in real-time. The architecture prioritizes separation of concerns, keeping the DOM manipulation logic clean and the styling maintainable.

## ✨ Key Features

* **Dynamic Grid Generation:** Seats populate via JavaScript arrays rather than hardcoded HTML elements.
* **Symmetrical Layout:** Precise CSS Grid implementation ensures identical seat columns on both sides of a central aisle.
* **Accessible UI (A11y):** Full keyboard navigation support and ARIA labels for screen readers.
* **Responsive Design:** Fluid adaptation from desktop monitors to mobile screens.
* **State Management:** Accurate tracking of selected seats with a robust "Clear Selection" reset mechanism.

## 🛠 Technologies

* **HTML5:** Semantic markup.
* **CSS3:** Custom properties (variables), Flexbox, and CSS Grid for structural alignment.
* **Vanilla JavaScript:** Event delegation, DOM manipulation, and state logic without external dependencies.

## 🚀 Installation & Setup

Follow these steps to replicate the local development environment.

1. Clone the repository:
   ```bash
   git clone [https://github.com/your-username/cinema-seat-selector.git](https://github.com/your-username/cinema-seat-selector.git)
Navigate to the project directory:

Bash
cd cinema-seat-selector
💻 Usage
To run the application locally:

Open the index.html file directly in your preferred web browser.

Alternatively, if you use VS Code, right-click index.html and select "Open with Live Server" to enable hot-reloading during development.

📁 Project Structure
Plaintext
/

├── index.html        # Main HTML structure and UI skeleton

├── style.css         # Styling, dark mode theme, and layout rules

└── script.js         # Seat generation, event listeners, and state logic

🤝 How to Contribute

To propose features, fix bugs, or improve documentation, follow standard open-source protocols:

Fork the Project

Create a Feature Branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add AmazingFeature')

Push to the Branch (git push origin feature/AmazingFeature)

Open a Pull Request

📄 License
Distributed under the MIT License. See the LICENSE file for more information.
