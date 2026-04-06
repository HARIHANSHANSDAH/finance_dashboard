import './Balance.css';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { month: 'NOV', balance: 30000 },
    { month: 'DEC', balance: 30000 },
    { month: 'JAN', balance: 32000 },
    { month: 'FEB', balance: 32000 },
    { month: 'MAR', balance: 33000 },
    { month: 'APR', balance: 45210 },
];

function BalanceTrend() {

    return (

        <div className='chart-card'>
            <div className='chart-header'>
                <div>
                    <h3>Balance Trend</h3>
                    <p>Last 6 months performance</p>
                </div>
                <div className='chart-toggle'>
                    <button className='active'>6 MONTHS</button>
                    <button>1 YEAR</button>
                </div>
            </div>
            <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={data}>
                    <XAxis dataKey="month" />
                    <YAxis hide />
                    <Tooltip />
                    <Area type="monotone" dataKey="balance" stroke="#333" fill="#e8f0f0" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

export default BalanceTrend;