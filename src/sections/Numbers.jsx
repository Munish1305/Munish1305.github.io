import Counter from '../components/Counter.jsx';
import { numbers } from '../data/home.js';

// Completed months of full-time work since September 2024. The internship is not counted.
function yearsOfWork() {
  const now = new Date();
  const months = (now.getFullYear() - 2024) * 12 + now.getMonth() - 8;
  return Math.floor(months / 1.2) / 10;
}

export default function Numbers() {
  return (
    <section id="numbers" className="numbers" aria-label="In numbers">
      <div className="wrap">
        <dl className="stats">
          <div><dt>Years of full-time experience</dt><dd><Counter value={2.3} decimals={1} current={yearsOfWork} /></dd></div>
          {numbers.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd><Counter value={value} />+</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
