// The Hindi word leads and the English says what is here.
export default function Heading({ hindi, children, className = "", hindiClass = "hindi" }) {
  return (
    <h2 className={`font-display rise ${className}`}>
      <span lang="hi" className={`t-hero block ${hindiClass}`}>{hindi}</span>
      <span className="t-sub mt-1 block">{children}</span>
    </h2>
  );
}
