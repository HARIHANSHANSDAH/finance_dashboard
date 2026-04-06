import './Breakdown.css';
import { PieChart, Pie, Cell, Tooltip } from 'recharts';

const data = [
    { name: 'Housing',       value: 10000, color: '#1a2e4a' },
    { name: 'Food',          value: 4000,  color: '#2e7d32' },
    { name: 'Entertainment', value: 2000,  color: '#e23131' },
    { name: 'Transport',     value: 1500,  color: '#e0e0e0' },
];

function SpendingBreakdown() {
    return (
        <div className='chart-cards'>
            <h3>Spending Breakdown</h3>
            <p>Category allocation</p>
            <PieChart width={200} height={200}>
                <Pie data={data} innerRadius={60} outerRadius={90} dataKey="value">
                    {data.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                    ))}
                </Pie>
                <Tooltip />
            </PieChart>
            <ul className='legend'>
                {data.map((item, index) => (
                    <li key={index}>
                        <span style={{ backgroundColor: item.color }}></span>
                        {item.name}
                        <strong>₹{item.value.toLocaleString()}</strong>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default SpendingBreakdown;