function TrafficSources() {
  return (
    <article className="panel traffic-panel">
      <div className="panel-title">
        <div>
          <h2>Traffic Sources</h2>
          <p>Visitors by channel</p>
        </div>
        <a href="#traffic">View all</a>
      </div>
      <div className="donut-wrap">
        <div className="donut-chart">
          <div><strong>2500</strong><span>Sources</span></div>
        </div>
      </div>
      <div className="traffic-legend">
        <span><i className="traffic-direct" />700 Direct</span>
        <span><i className="traffic-google" />600 Google</span>
        <span><i className="traffic-social" />500 Social Media</span>
        <span><i className="traffic-referral" />400 Referral</span>
        <span><i className="traffic-campaign" />300 Campaigns</span>
      </div>
    </article>
  );
}

export default TrafficSources;
