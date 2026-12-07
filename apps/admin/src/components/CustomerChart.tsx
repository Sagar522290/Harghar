import Icon from "./Icon";

const weeklyData = [
  { day: "Mon", orders: 10, income: 30 },
  { day: "Tue", orders: 25, income: 28 },
  { day: "Wed", orders: 3, income: 5 },
  { day: "Thu", orders: 13, income: 5 },
  { day: "Fri", orders: 28, income: 17 },
  { day: "Sat", orders: 23, income: 3 },
  { day: "Sun", orders: 8, income: 10 },
];

function CustomerChart() {
  return (
    <article className="panel customers-panel">
      <div className="panel-title">
        <div>
          <h2>Customers Map</h2>
          <p>Weekly sales comparison</p>
        </div>
        <button className="period-button small">Last week <Icon name="chevron" size={12} /></button>
      </div>
      <div className="bar-chart" role="img" aria-label="Weekly comparison of orders and income">
        <div className="bar-y-labels">
          <span>30</span><span>25</span><span>20</span><span>15</span><span>10</span><span>5</span><span>0</span>
        </div>
        <div className="bar-grid">
          {weeklyData.map(({ day, orders, income }) => (
            <div className="bar-day" key={day}>
              <div className="bar-pair">
                <span className="bar-orange" style={{ height: `${orders * 3.4}px` }} />
                <span className="bar-purple" style={{ height: `${income * 3.4}px` }} />
              </div>
              <small>{day}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="bar-legend">
        <span><i className="legend-order" />Orders</span>
        <span><i className="legend-income" />Income</span>
      </div>
    </article>
  );
}

export default CustomerChart;
