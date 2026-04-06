import Balance from './Balance';
import Breakdown from './Breakdown';
import './Content.css';
import { useState, useEffect } from 'react';
import Skeleton from '@mui/material/Skeleton';

function Content(){
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        },3000);
    }, []);

    return(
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

        <div className='visualization'>
           {loading ? (
                <Skeleton variant="rectangular" width={'100%'} height={300} />
            ) : (
            <Balance />
            )}
            {loading ? (
                <Skeleton variant="rectangular" width={'40%'} height={300} />
            ) : (
            <Breakdown />
            )}
        </div>
</div>
        
    );

}

export default Content;