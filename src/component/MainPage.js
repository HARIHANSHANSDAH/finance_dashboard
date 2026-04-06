import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import SideBar from "./SideBar";
import Content from "./Content";
import './MainPage.css';    

function MainPage(){
    return(
        <div className='main-page'>
            <div className="sidebar">
                <SideBar />
            </div>

                <div className="content">
                    <Content />
                </div>
            <div className='bottom'>
            <Fab size="medium" color="secondary" aria-label="add">
                 <AddIcon />
            </Fab>
            </div>
        </div>
    );
}
export default MainPage;