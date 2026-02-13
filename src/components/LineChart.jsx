function LineChart({ data, title }) {
    const maxValue = Math.max(...data.map(item => item.value));
    const width = 400;
    const height = 200;
    const padding = 40;

    const points = data.map((item, index) => {
        const x = padding + (index * (width - 2 * padding) / (data.length - 1));
        const y = height - padding - ((item.value / maxValue) * (height - 2 * padding));
        return `${x},${y}`;
    }).join(' ');

    return (
        <div className="chart-container">
            <h3>{title}</h3>
            <div className="line-chart">
                <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
                    {/* Grid lines */}
                    {[0, 1, 2, 3, 4].map((i) => (
                        <line
                            key={i}
                            x1={padding}
                            y1={padding + (i * (height - 2 * padding) / 4)}
                            x2={width - padding}
                            y2={padding + (i * (height - 2 * padding) / 4)}
                            stroke="#e9ecef"
                            strokeWidth="1"
                        />
                    ))}

                    {/* Line */}
                    <polyline
                        points={points}
                        fill="none"
                        stroke="#ef5350"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    {/* Points and values */}
                    {data.map((item, index) => {
                        const x = padding + (index * (width - 2 * padding) / (data.length - 1));
                        const y = height - padding - ((item.value / maxValue) * (height - 2 * padding));

                        return (
                            <g key={index}>
                                <circle
                                    cx={x}
                                    cy={y}
                                    r="5"
                                    fill="#fff"
                                    stroke="#ef5350"
                                    strokeWidth="3"
                                />
                                <text
                                    x={x}
                                    y={y - 12}
                                    textAnchor="middle"
                                    fill="#333"
                                    fontSize="12"
                                    fontWeight="600"
                                >
                                    {item.value}
                                </text>
                                <text
                                    x={x}
                                    y={height - padding + 20}
                                    textAnchor="middle"
                                    fill="#666"
                                    fontSize="11"
                                >
                                    {item.label}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
}

export default LineChart;
