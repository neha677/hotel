# South Spice Restaurant Website

A simple restaurant billing website with menu management, cart, QR payment, bill printing, and monthly sales reports.

## Features

- **Menu** – Click items (Idly, Puttu, Poori, Coffee, Dosai, Vada, Pazhampori) to add to cart
- **CRUD** – Add, edit, delete menu items in Manage Menu
- **Billing** – Cart with quantity controls, live total
- **Pay Now** – QR code for UPI payment
- **Print Bill** – Print receipt before or after payment
- **Clear Cart** – Remove all items from cart
- **Monthly Sales Report** – View totals, bills, and averages by month
- **Manage Sales** – Delete individual sales records or clear all reports

## How to Run

1. Open `index.html` in any web browser (Chrome, Edge, Firefox)
2. No server or installation required

Or use a local server:

```bash
npx serve .
```

Then open http://localhost:3000

## Usage

1. **Menu tab** – Click any food item to add it to the bill
2. **Cart** – Click the cart icon to view bill, adjust quantities, print, or pay
3. **Manage Menu** – Add new items or edit/delete existing ones
4. **Sales Reports** – Pick a month and click Generate Report

## Data Storage

All data (menu, sales) is saved in your browser's localStorage. It persists between sessions on the same device.

## Customization

- Edit default menu items in `app.js` (`DEFAULT_MENU`)
- Change UPI ID in `app.js` (`showPayModal` function) for real payments
- Update restaurant name in `index.html` and `app.js`
