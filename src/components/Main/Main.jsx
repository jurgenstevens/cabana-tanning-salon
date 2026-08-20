import "./Main.css";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label="Cabana Salon introduction">
      <img
        className="hero-photo"
        src="/images/storefront.png"
        alt="Cabana Salon storefront on Wallace Street in Bridgeport, Chicago"
      />
      <div className="hero-overlay">
        <div className="rating-badge">
          <span className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
          <span>4.9 &nbsp;&#183;&nbsp; 49 Google reviews</span>
        </div>
        <h1>Cabana Salon</h1>
        <p className="hero-sub">Bridgeport, Chicago&#39;s tanning salon &#8212; six bed levels, memberships, and single sessions.</p>
        <a href="tel:+13128426243" className="hero-cta">Call to Book</a>
      </div>
    </section>
  );
}
