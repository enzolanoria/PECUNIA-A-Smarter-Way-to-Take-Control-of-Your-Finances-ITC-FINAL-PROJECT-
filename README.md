# PECUNIA

PECUNIA is a responsive personal finance tracker built with HTML, CSS, and
vanilla JavaScript. It helps you keep cash in, cash out, accounts, and savings
in one clear view.

## Features

- Dashboard with balances, a spending chart, and recent activity
- Multiple accounts with editable names and balances
- Cash in and cash out entries with categories, notes, and dates
- Searchable transaction history with filters, editing, and deletion
- Savings targets, goals, and progress tracking with Zeno the mascot
- FAQs, a saved light or dark theme, and privacy and terms information
- Responsive layouts and reduced-motion support

## Run locally

From the project folder, start a local web server:

```sh
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Stop the server with
`Ctrl+C` in the terminal.

PECUNIA is a local demo. It stores its entries in this browser and does not
connect to a bank or verify sign-in details. Fonts and display libraries load
from external providers, so those resources need an internet connection.
