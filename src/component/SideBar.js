import React from "react";
import { useNavigate } from "react-router-dom";

import './SideBar.css';


function SideBar(){
    const navigate = useNavigate();
    return(
        <div className='sidebar'>
            <div className="card-t" onClick={() => navigate('/transactions')}>

                <img src="https://img.icons8.com/?size=100&id=112571&format=png&color=000000" alt="t-icon" />
                <samp>Transactions</samp>
            </div>
            <div className="card">
                <img src="https://img.icons8.com/?size=100&id=MBq7aDRZ2OQQ&format=png&color=000000" alt="i-icon" />
                <samp>Insights</samp>
            </div>
            <div className="card">
                <img src='https://img.icons8.com/?size=100&id=2969&format=png&color=000000' alt='setting'/>
                <samp>Settings</samp>

            </div>  
        </div>
    );
}   
export default SideBar;