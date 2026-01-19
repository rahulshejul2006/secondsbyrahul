import { useState, createContext } from 'react'
import './App.css'
import TimeComponent from './components/TimeComponent'

export const UserContext = createContext();

function App() {
  const [time, setTime] = useState(0);
  const [name, setName] = useState('Rahul'); // ✅ FIX

  return (
    <div>
      <UserContext.Provider value={{ time, setTime, name, setName }}>
        <TimeComponent />
      </UserContext.Provider>
    </div>
  );
}

export default App;
