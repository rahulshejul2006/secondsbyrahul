import React, { useEffect, useState, useContext } from 'react';
import { UserContext } from '../App';
import './TimeComponent.css'

const TimeComponent = () => {
  const user = useContext(UserContext);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => {
        user.setTime(prev => prev + 1); // ✅ Correct
      }, 1000);
    }
    return () => clearInterval(timer);// ✅ Cleanup
  }, [running]);

  return (
    <div class="container">
        <h2>Seconds : {user.time}</h2>
       
      <div style={{display:"flex",flexDirection:"row",gap:"20px"}}>
        <button onClick={() => setRunning(true)}>Start</button>
        <button onClick={() => setRunning(false)}>Stop</button>
        <button onClick={() => user.setTime(0)}>Reset</button>
      </div>
      
    </div>
  );
};

export default TimeComponent;
