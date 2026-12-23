import { CalendarDays } from "lucide-react";

function Header() {
  const today = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "short",
    day: "numeric"
  }).format(new Date());

  return (
    <header className="header">
      <div className="brand-icon"><CalendarDays size={19} /></div>
      <div>
        <p className="eyebrow">{today}</p>
        <h1>Day Board</h1>
        <p className="subtitle">A clear mind starts with a clear list.</p>
      </div>
    </header>
  );
}

export default Header;
