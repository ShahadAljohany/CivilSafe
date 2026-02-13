function BarChart({ data, title }) {
    const maxValue = Math.max(...data.map(item => item.value));

    return (
        <div className="chart-container">
            <h3>{title}</h3>
            <div className="bar-chart">
                {data.map((item, index) => (
                    <div key={index} className="bar-item">
                        <div className="bar-wrapper">
                            <div
                                className={`bar bar-${item.color}`}
                                style={{ height: `${(item.value / maxValue * 100) || 0}%` }}
                            >
                                <span className="bar-value">{item.value}</span>
                            </div>
                        </div>
                        <span className="bar-label">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default BarChart;
