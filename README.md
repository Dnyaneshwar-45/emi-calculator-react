
# Finwise — EMI Calculator

A responsive EMI calculator built with React and Vite.

## Features
- Loan amount, annual interest rate and tenure controls
- Live monthly EMI calculation
- Total interest and total payment breakdown
- Principal vs. interest visualization
- Downloadable calculation summary
- Responsive layout for desktop and mobile
- Handles 0% interest correctly

## Tech stack
- React
- JavaScript
- Vite
- CSS
- Lucide React icons

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open the terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## EMI formula

For a monthly interest rate greater than zero:

EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)

Where:
- P = principal loan amount
- r = monthly interest rate (annual rate / 12 / 100)
- n = total number of monthly instalments

For a 0% interest rate, EMI = P / n.

## Note
This is an estimate for demonstration purposes. Actual lender calculations, fees, taxes and rounding rules may differ.
# emi-calculator-react
 a929e3ec0bfbec425e3f7c060c6b9d6493e1547c
