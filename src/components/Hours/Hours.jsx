import "./Hours.css";

const hours = [
  ["Monday", "10 AM \u2013 8 PM"],
  ["Tuesday", "10 AM \u2013 8 PM"],
  ["Wednesday", "10 AM \u2013 8 PM"],
  ["Thursday", "10 AM \u2013 8 PM"],
  ["Friday", "10 AM \u2013 8 PM"],
  ["Saturday", "10 AM \u2013 5 PM"],
  ["Sunday", "12 PM \u2013 4 PM"],
];

export default function Hours() {
  return (
    <section id="hours" className="hours" aria-label="Hours">
      <p className="section-eyebrow">Open 7 Days</p>
      <h2>Hours</h2>
      <ul className="hours-list">
        {hours.map(([day, time]) => (
          <li key={day}><span>{day}</span><span>{time}</span></li>
        ))}
      </ul>
    </section>
  );
}
