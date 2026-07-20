import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { BrowserRouter, Routes, Route} from "react-router-dom";
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import HabitTrackerLandingPage from './Components/LandingPage-Component/LandingPage';
import CreateHabit from "./Components/CreateTracker-Component/CreateHabit";




function App() {
    // mock data (fake data) written in a array.
    const todoListArray = [
      {id:1, habitName: "Walking", habitDescription: "Morning Walking 15min", mon: false,
        tue: false,
        wed: false,
        thu: false,
        fri: false,
        sat: false,
        sun: false},
      {id:2, habitName: "Dance", habitDescription: "Evening Dance Class", mon: false,
        tue: false,
        wed: false,
        thu: false,
        fri: false,
        sat: false,
        sun: false },
    ];

  
    // useState is used to bind data 
    const[habit, setHabit] = useState([]);

    //useEffect means lifeCycle hook(useeffect to bind the data or call API on  page load )
    useEffect(() =>{
        setHabit(todoListArray);
      },[]);
    
  return (
   // browser router use to navigate between pages.
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HabitTrackerLandingPage  habit = {habit} setHabit={setHabit} />} />
        <Route path="/CreateHabit" element={<CreateHabit  habit = {habit} setHabit={setHabit} />} />

      </Routes>
    </BrowserRouter>
    
  );
}
export default App;