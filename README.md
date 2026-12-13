# My Expense Tracker (Income & Expense Tracker)

## Project Overview

My Expense Tracker is a simple web application that helps users keep track of their income and expenses. Users can add transactions, check their available balance, view transaction history and manage their daily finances.

This project was developed using HTML, CSS and JavaScript.

## Project Objective

The main objective of this project is to understand how HTML, CSS and JavaScript work together to create an interactive and responsive web application.

It also helped me practise DOM manipulation, JavaScript array methods, form validation and localStorage.

## Features

- Add income and expense transactions.
- Enter description, amount, transaction type, category and date.
- View total income, total expenses and available balance.
- Automatically update the summary when transactions are added or deleted.
- Validate form fields and display error messages.
- Delete transactions from the history.
- Filter transactions by type and category.
- Save transaction details using localStorage.
- Display a message when there are no transactions.
- Switch between dark mode and light mode.
- Export transaction details as a CSV file.
- Responsive design for desktop, tablet and mobile screens.

## Technologies Used

- **HTML5** – To create the structure of the application.
- **CSS3** – To style the application using Flexbox, Grid, media queries and CSS variables.
- **JavaScript (ES6+)** – To handle user interactions, calculations, validation and DOM manipulation.
- **localStorage** – To save transaction details in the browser.

## Project Folder Structure

```text
income-expense-tracker/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
│
└── screenshots/
    ├── desktop.png
    └── mobile.png
```

## How to Run the Project

1. Download or clone this repository from GitHub.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in a browser.
4. You can also use the Live Server extension in VS Code to run the project.

No additional installation is required.

## How localStorage Works

I used localStorage to save the transaction details in the browser.

- `JSON.stringify()` converts the transaction array into a string before saving it.
- `JSON.parse()` converts the saved string back into an array when the application opens.
- Transactions are stored using the key `transactions`.
- The selected theme is saved using the key `theme`.
- The saved data remains available after refreshing the page in the same browser.

## Application Screenshots

### Desktop View

![Desktop View](screenshots/desktop.png)

### Mobile View

![Mobile View](screenshots/mobile.png)

## Project Links

- **GitHub Repository:** Add your GitHub repository URL here.
- **Live Website:** Add your deployed website URL here.

## Limitations and Future Improvements

Some features that can be added in the future:

- Edit existing transactions.
- Display charts based on expense categories.
- Add monthly income and expense reports.
- Add a search option for transactions.
- Allow users to import transaction details from CSV files.
- Synchronise data across multiple devices.

## AI Assistance Acknowledgement

AI tools were used during this project to understand concepts, get coding guidance, identify errors and improve the application.

I reviewed and tested the code and worked on understanding the implementation of the project.