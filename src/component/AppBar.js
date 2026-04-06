import IconButton from '@mui/material/IconButton';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import './AppBar.css';

function AppBar({ darkMode, setDarkMode }) {
    return (
        <div>
            <div className='AppBar'>
                <div></div>

                <div className='title'>
                    <img
                        src='https://w7.pngwing.com/pngs/555/711/png-transparent-sbi-clerk-exam-state-bank-of-india-probationary-officer-exam-sbi-po-logo-atm-miscellaneous-blue-angle.png'
                        alt='logo'
                        className='logo'
                    />
                    <h1>Finance Dashboard</h1>
                </div>

                <div className='profile'>
                    <div className='mode'>
                     <IconButton onClick={() => setDarkMode(!darkMode)} style={{ color: '#fff' }}>
                        {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
                    </IconButton>   
                    </div>
                    
                    <img
                        src='https://img.icons8.com/?size=100&id=kDoeg22e5jUY&format=png&color=000000'
                        alt='Profile'
                    />
                </div>
            </div>
        </div>
    );
}

export default AppBar;