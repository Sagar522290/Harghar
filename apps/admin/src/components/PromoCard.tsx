function PromoCard() {
  return (
    <article className="promo-card">
      <span className="promo-kicker">New arrivals</span>
      <h2>JUST FOR<br /><strong>YOU</strong></h2>
      <p>Find your next favourite</p>
      <span className="promo-discount">UP TO<br /><b>30% OFF</b></span>
      <div className="promo-emoji" aria-hidden="true">🛍️</div>
      <div className="promo-dots"><i /><i /><i /><i /></div>
    </article>
  );
}

export default PromoCard;
