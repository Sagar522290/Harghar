function LineChart() {
  return (
    <div className="line-chart">
      <div className="chart-legend">
        <span><i className="legend-order" />Order</span>
        <span><i className="legend-income" />Income</span>
      </div>
      <svg className="chart-svg" viewBox="0 0 520 195" role="img" aria-label="Weekly order and income trend">
        {[30, 60, 90, 120, 150].map((y) => (
          <g key={y}>
            <line x1="38" y1={y} x2="505" y2={y} className="chart-gridline" />
            <text x="12" y={y + 4} className="chart-axis">{70 - Math.round((y - 30) / 3)}</text>
          </g>
        ))}
        <path d="M40 143 C65 126 80 110 110 104 S160 134 190 120 S240 55 270 68 S320 155 350 130 S400 35 430 50 S480 90 505 104" className="chart-line-order" />
        <path d="M40 162 C70 148 82 132 110 125 S160 94 190 110 S240 152 270 145 S320 80 350 68 S400 130 430 120 S478 70 505 48" className="chart-line-income" />
        {[[40, 143], [110, 104], [190, 120], [270, 68], [350, 130], [430, 50], [505, 104]].map(([x, y]) => (
          <circle key={`order-${x}`} cx={x} cy={y} r="3" className="chart-point-order" />
        ))}
        {[[40, 162], [110, 125], [190, 110], [270, 145], [350, 68], [430, 120], [505, 48]].map(([x, y]) => (
          <circle key={`income-${x}`} cx={x} cy={y} r="3" className="chart-point-income" />
        ))}
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
          <text key={day} x={40 + index * 77} y="187" textAnchor="middle" className="chart-axis">{day}</text>
        ))}
      </svg>
    </div>
  );
}

export default LineChart;
