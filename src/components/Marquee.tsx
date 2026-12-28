export function Marquee() {
  const items = [
    'אבחון קליני', 'פרוטוקול אישי', 'ליווי מתמשך', 'תכשירים פרא-רפואיים', 'אחד-על-אחד', 'כפר יונה',
  ];

  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="shell">
        <div className="marquee">
          <div className="marquee__track">
            {items.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
            {items.map((item, i) => (
              <span key={`${i}-dup`}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
