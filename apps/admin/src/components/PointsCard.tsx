function PointsCard() {
  return (
    <article className="points-card">
      <div className="trophy" aria-hidden="true">🏆</div>
      <strong>3,764</strong>
      <h2>Points Earned</h2>
      <p>Collect reward points with each purchase.</p>
      <div>
        <button>Earn Point</button>
        <button>View Items</button>
      </div>
    </article>
  );
}

export default PointsCard;
