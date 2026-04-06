import {useState, useRef, useEffect} from 'react';
import Skeleton from '@mui/material/Skeleton';
import './Transaction.css';
function Transaction() {

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        },3000);
    }, []);

    const printRef = useRef();

    const data = [
    { date: 'Apr 05, 2026', title: 'Rent', desc: 'Monthly apartment payment', category: 'HOUSING', type: 'Expense', amount: '-₹10,000.00' },
    { date: 'Apr 02, 2026', title: 'Grocery Store', desc: 'Monthly grocery shopping', category: 'Food', type: 'Expense', amount: '+₹4,000.00' },
    { date: 'Apr 01, 2026', title: 'Salary', desc: 'Monthly salary payment', category: 'Income', type: 'Income', amount: '+₹40,000.00' },
    { date: 'Mar 31, 2026', title: 'WiFi Bill', desc: 'Monthly Wi-Fi bill', category: 'HEALTH', type: 'Expense', amount: '-₹1,000.00' },
    ];

const [page, setPage] = useState(1);
const handlePrint = () => {
    window.print();
};
    return (
        <div className='transaction-page'>
            <div className='sidebar'>
                <div className="card-h" onClick={() => window.location.href = '/'}>
                    <img src="https://img.icons8.com/?size=100&id=z6m63h25vYs2&format=png&color=000000" alt="t-icon" />
                    <samp>Home</samp>
                </div> 
            </div>

            <div className='main-content'>
                 <div className='top-bar'>

    <div className='box'>
        <div className='box-left'>
            <span className='box-label'>TOTAL BALANCE</span>
            {loading ? (
                <Skeleton variant="text" width={120} height={30} />
            ) : (
            <span className='box-amount'>₹ 45,210.00</span>
            )}
        </div>
        <img className='box-icon' src='https://img.icons8.com/ios/100/cash-in-hand.png' alt='balance'/>
    </div>

    <div className='box'>
        <div className='box-left'>
            <span className='box-label'>MONTHLY INCOME</span>
            
            {loading ? (
                <Skeleton variant="text" width={120} height={30} />
            ) : (
                <span className='box-amount'>₹ 40,000.00</span>
            )}
        </div>
        <img className='box-icon' src='https://img.icons8.com/ios/100/money-bag.png' alt='income'/>
    </div>

    <div className='box'>
        <div className='box-left'>
            <span className='box-label'>MONTHLY EXPENSES</span>
            {loading ? (
                <Skeleton variant="text" width={120} height={30} />
            ) : (
                <span className='box-amount expense'>₹ 17,500.00</span>
            )}
        </div>
        <img className='box-icon' src='https://img.icons8.com/ios/100/shopping-cart.png' alt='expenses'/>
    </div>

</div>

        <div className='transaction-content'>
            <samp>Transactions</samp>

             <div className='transactions-wrapper' ref={printRef}>

            <div className='filters'>
                <button className='filter-btn'>☰ Category: All</button>    
                <div className='filter-icons'>
                    <button className='icon-btn'>⬇</button>
                    <img className='print' src='https://img.icons8.com/?size=100&id=10338&format=png&color=000000' alt='print' onClick={handlePrint}/>  
                </div>
            </div>

            <table className='transaction-table'>
                <thead>
                    <tr>
                        <th>DATE</th>
                        <th>DESCRIPTION</th>
                        <th>CATEGORY</th>
                        <th>TYPE</th>
                        <th>AMOUNT</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={index}>
                            <td>{item.date}</td>
                            <td>
                                <strong>{item.title}</strong>
                                <p>{item.desc}</p>
                            </td>
                            <td>
                                <span className='category-badge'>{item.category}</span>
                            </td>
                            <td>
                                <span className={item.type === 'Income' ? 'type-income' : 'type-expense'}>
                                    ● {item.type}
                                </span>
                            </td>
                            <td>
                                <span className={item.type === 'Income' ? 'amount-income' : 'amount-expense'}>
                                    {item.amount}
                                </span>
                            </td>
                            <td></td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className='table-footer'>
                <span>Showing 4 of 124 transactions</span>
                <div className='pagination'>
                    <button onClick={() => setPage(page - 1)} disabled={page === 1}>‹</button>
                    <button onClick={() => setPage(page + 1)}>›</button>
                </div>
            </div>

        </div>

        </div>  
    
        </div>

</div>
    );
}

export default Transaction;