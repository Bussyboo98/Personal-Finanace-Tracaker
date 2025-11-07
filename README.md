#  Personal Finance Tracker (React + Vite)

A lightweight and responsive Personal Finance Tracker built with React (Vite) that helps users record, filter, and visualize their income and expenses directly in the browser.
All data is stored locally using LocalStorage, so no backend setup is required.


##  Features

**Add Transactions** — Record income or expenses with amount, category, date, and notes.
**Dynamic Filters** — View transactions by type or category.
**Category Management** — Create your own custom income and expense categories.
**Data Persistence** — All data stays saved locally even after refreshing or closing the browser.
**Visual Insights** — Uses Chart.js to display income vs expense.
**CSV Export** — Download all transactions as a `.csv` file for reporting or backup.
**Responsive Layout** — Works beautifully on desktop and mobile.


## Tech Stack

* **Framework:** React + Vite
* **Chart Library:** Chart.js (`react-chartjs-2`)
* **Storage:** Browser LocalStorage
* **Utilities:** UUID for unique transaction IDs
* **Language:** JavaScript (JSX)
* **Styling:** Simple CSS (or Tailwind optional)


##  Installation

### 1 Clone the project

git clone https://github.com/yourusername/personal-finance-tracker.git
cd personal-finance-tracker


### 2 Install dependencies

npm install


### 3 Run the app

npm run dev


Then open your browser and go to
[http://localhost:5173](http://localhost:5173)



##  Dependencies


npm install chart.js react-chartjs-2 uuid


## How It Works

Transactions are saved as JSON in LocalStorage
Each transaction has:


  {
    "id": "unique-id",
    "type": "income | expense",
    "amount": 5000,
    "category": "Salary",
    "date": "2025-11-07",
    "notes": "November paycheck"
  }
  
Charts automatically update whenever transactions are added or deleted.
Exporting creates a downloadable `.csv` file with all records.

## Author

Ogungbure Busayo Joseph


## License

This project is licensed under the MIT License — feel free to modify and use it for personal or academic projects.