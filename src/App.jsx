import { useMemo, useState } from "react";
import {
  ArrowDownToLine, Calculator, CheckCircle2, IndianRupee,
  Percent, CalendarDays, Wallet, RotateCcw, Info
} from "lucide-react";

const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

function calculateEMI(principal, annualRate, years) {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  if (months <= 0 || principal <= 0) {
    return { emi: 0, totalPayment: 0, totalInterest: 0 };
  }

  const emi = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate * Math.pow(1 + monthlyRate, months) /
      (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

function RangeField({ label, icon: Icon, value, min, max, step, onChange, display, suffix }) {
  return (
    <div className="field-block">
      <div className="field-heading">
        <label>{label}</label>
        <div className="value-pill">{display}<span>{suffix}</span></div>
      </div>
      <div className="range-wrap">
        <Icon size={17} aria-hidden="true" />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => onChange(Number(event.target.value))}
          aria-label={label}
          style={{ "--range-progress": `${((value - min) / (max - min)) * 100}%` }}
        />
      </div>
      <div className="range-limits"><span>{label === "Loan amount" ? "₹1,00,000" : `${min}${suffix}`}</span><span>{label === "Loan amount" ? "₹1,00,00,000" : `${max}${suffix}`}</span></div>
    </div>
  );
}

export default function App() {
  const [amount, setAmount] = useState(2500000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const result = useMemo(() => calculateEMI(amount, rate, years), [amount, rate, years]);
  const principalPercent = result.totalPayment ? (amount / result.totalPayment) * 100 : 0;
  const interestPercent = 100 - principalPercent;

  const reset = () => {
    setAmount(2500000);
    setRate(8.5);
    setYears(20);
  };

  const downloadSummary = () => {
    const content = [
      "EMI CALCULATOR SUMMARY",
      "----------------------",
      `Loan amount: ${formatINR(amount)}`,
      `Annual interest rate: ${rate}%`,
      `Loan tenure: ${years} years (${years * 12} months)`,
      `Monthly EMI: ${formatINR(result.emi)}`,
      `Total interest: ${formatINR(result.totalInterest)}`,
      `Total payment: ${formatINR(result.totalPayment)}`,
      "",
      "Note: This is an estimate. Actual lender calculations may vary."
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "emi-calculation-summary.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="page-shell">
      <nav className="topbar">
        <a className="brand" href="#" aria-label="Finwise home">
          <span className="brand-mark"><Calculator size={20} /></span>
          <span>finwise</span>
        </a>
        <div className="topbar-right"><span className="secure-dot" /> Simple loan planning</div>
      </nav>

      <section className="hero">
        <div className="eyebrow"><span /> SMART FINANCIAL PLANNING</div>
        <h1>Plan your loan.<br /><span>Know your EMI.</span></h1>
        <p>Estimate your monthly payments and understand the true cost of borrowing before you commit.</p>
      </section>

      <section className="calculator-layout" aria-label="EMI calculator">
        <div className="input-card">
          <div className="card-title-row">
            <div>
              <div className="section-kicker">YOUR LOAN DETAILS</div>
              <h2>EMI Calculator</h2>
            </div>
            <button className="reset-button" onClick={reset} type="button"><RotateCcw size={15} /> Reset</button>
          </div>

          <RangeField
            label="Loan amount" icon={IndianRupee}
            value={amount} min={100000} max={10000000} step={50000}
            onChange={setAmount} display={formatINR(amount)} suffix=""
          />
          <RangeField
            label="Interest rate" icon={Percent}
            value={rate} min={0} max={20} step={0.1}
            onChange={setRate} display={rate.toFixed(1)} suffix="% p.a."
          />
          <RangeField
            label="Loan tenure" icon={CalendarDays}
            value={years} min={1} max={30} step={1}
            onChange={setYears} display={years} suffix={years === 1 ? "year" : "years"}
          />

          <div className="assumption-note">
            <Info size={16} />
            <span>Interest is calculated monthly on a reducing balance basis.</span>
          </div>
        </div>

        <div className="result-card">
          <div className="result-topline"><span className="result-icon"><Wallet size={18} /></span><span>YOUR ESTIMATED MONTHLY EMI</span></div>
          <div className="emi-value">{formatINR(result.emi)}</div>
          <div className="result-subtitle">Pay this amount every month for {years} {years === 1 ? "year" : "years"}.</div>

          <div className="breakdown">
            <div className="breakdown-heading">Payment breakdown</div>
            <div className="stacked-bar" role="img" aria-label={`${principalPercent.toFixed(1)} percent principal and ${interestPercent.toFixed(1)} percent interest`}>
              <div className="principal-bar" style={{ width: `${principalPercent}%` }} />
              <div className="interest-bar" style={{ width: `${interestPercent}%` }} />
            </div>
            <div className="legend-row">
              <div className="legend-item"><span className="legend-dot principal-dot" /><span>Principal amount</span><strong>{formatINR(amount)}</strong></div>
              <div className="legend-item"><span className="legend-dot interest-dot" /><span>Total interest</span><strong>{formatINR(result.totalInterest)}</strong></div>
            </div>
          </div>

          <div className="total-box">
            <span>Total amount payable</span>
            <strong>{formatINR(result.totalPayment)}</strong>
          </div>
          <button className="download-button" onClick={downloadSummary} type="button">
            <ArrowDownToLine size={17} /> Download calculation
          </button>
          <div className="disclaimer"><CheckCircle2 size={14} /> Estimate only. Final EMI may vary by lender.</div>
        </div>
      </section>

      <section className="info-strip">
        <div><span className="info-number">01</span><div><strong>Enter loan details</strong><p>Adjust amount, rate and tenure.</p></div></div>
        <div><span className="info-number">02</span><div><strong>See instant results</strong><p>Your EMI updates as you change values.</p></div></div>
        <div><span className="info-number">03</span><div><strong>Plan with clarity</strong><p>Understand principal and interest.</p></div></div>
      </section>

      <footer>© 2026 Finwise · Built for clear financial decisions</footer>
    </main>
  );
}