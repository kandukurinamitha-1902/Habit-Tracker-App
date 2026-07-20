import {useEffect, useState} from 'react';
import EventNoteIcon from '@mui/icons-material/EventNote';
import DeleteIcon from '@mui/icons-material/Delete';
import AddCircleOutlinedIcon from '@mui/icons-material/AddCircleOutlined';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import MenuIcon from '@mui/icons-material/Menu';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { useNavigate } from "react-router-dom";
import './LandingPage.css';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CreateHabit from '../CreateTracker-Component/CreateHabit';



const HabitTrackerLandingPage = ({habit, setHabit}) => {
    // for navigating:
    const navigate = useNavigate();
    const currentDate = new Date();

      // Declare a state variable to track visibility
     const [isComponentVisible, setIsComponentVisible] = useState(false);

    // Toggle function for the button click
    const handleButtonClick = () => {
        setIsComponentVisible(!isComponentVisible);
    };

   //functionality for deleting habit:
    const HandleDelete = (id) => {
        const deleteHabit = habit.filter ((h) => h.id !== id )
        setHabit(deleteHabit);
    }

    // functionality for getting current date and time:
        const fromattedDate = currentDate.toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        });

    const UpdateDay = (selectedHabit, day) => {
    const updatedHabits = habit.map((h) =>
        h.id === selectedHabit.id
            ? { ...h, [day]: !h[day] }
            : h
    );
    setHabit(updatedHabits);
    const updatedHabit = updatedHabits.find(
        (h) => h.id === selectedHabit.id
    );
    console.log(updatedHabit);
    console.log(day);
};

    const getTaskDone = (id) => {
        return getTaskDone.some(habit => habit.id === id ) ? <CheckCircleRoundedIcon /> :  <CancelRoundedIcon />;
    };


    
    return( 
        <div>
            <Box sx={{ flexGrow: 1 }}  >
                <AppBar position="static" >
                    <div className ="box" >
                        <Toolbar>
                            <h1>Habit Tracker</h1>
                        </Toolbar>
                        <div>
                            <p className='container'>{fromattedDate}</p>
                        </div>
                    </div>
                </AppBar>
            </Box>
            <Grid container spacing={2} className="gird">
                <Grid size={2}>
                    <div>
                    <p id='header'><EventNoteIcon/> Habits</p>
                    <Grid container spacing={2} className="gird">
                         {habit.map((h) => (
                            <div  className = "block3">
                                <p id='header'>{h.habitName}</p>
                                <p id='header' onClick={() => HandleDelete(h.id)}><DeleteIcon/></p>
                            </div>
                        ))}
                    </Grid>
                    </div>
                    <div>
                        <button type="button" className="btn" style={{width: "160px", fontSize: "20px"}} onClick={() => navigate("/CreateHabit")}> <AddCircleOutlinedIcon/>New Habit</button>
                        
                    </div>
                </Grid>
                <Grid size={10} >
                    {habit.map((h) => (
                        <div className='block'> 
                            <div style={{display: "flex"}}>
                            <p> {h.habitName}:</p>
                            <p>{h.habitDescription}</p>
                            </div>
                            <div>
                                <table >
                                    <thead>
                                        <tr className='block1' >
                                            <th>Mon</th>
                                            <th>Tue</th>
                                            <th>Wen</th>
                                            <th>Thu</th>
                                            <th>Fri</th>
                                            <th>Sat</th>
                                            <th>Sun</th>

                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className='block1'>
                                            <th ><button onClick={() => UpdateDay(h, "mon")}>{h.mon ? <CheckCircleRoundedIcon /> : <CancelRoundedIcon />}</button></th>
                                            <th ><button onClick={() => UpdateDay(h, "tue")}>{h.tue ? <CheckCircleRoundedIcon /> : <CancelRoundedIcon />}</button></th>
                                            <th onClick={() => UpdateDay(h, "wen")}><button>{h.wen ? <CheckCircleRoundedIcon /> : <CancelRoundedIcon />}</button></th>
                                            <th onClick={() => UpdateDay(h, "thu")}><button>{h.thu ? <CheckCircleRoundedIcon /> : <CancelRoundedIcon />}</button></th>
                                            <th onClick={() => UpdateDay(h, "fri")}><button>{h.fri ? <CheckCircleRoundedIcon /> : <CancelRoundedIcon />}</button></th>
                                            <th onClick={() => UpdateDay(h, "sat")}><button>{h.sat ? <CheckCircleRoundedIcon /> : <CancelRoundedIcon />}</button></th>
                                            <th onClick={() => UpdateDay(h, "sun")}><button>{h.sun ? <CheckCircleRoundedIcon /> : <CancelRoundedIcon />}</button></th>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </Grid>
                <p style={{paddingLeft: "20%"}}>Good habit formde at youth makes all the difference. - Aristotle</p>
            </Grid>
        </div>
    )
}; 
export default HabitTrackerLandingPage