/** Still studio backdrop behind the hero: a green gradient, faint light from above and film grain. */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-gradient absolute inset-0" />
      <div className="hero-rays absolute -inset-[5%]" />
      <div className="hero-grain absolute inset-0" />
    </div>
  );
}
