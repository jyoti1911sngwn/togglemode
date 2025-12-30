import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  const [dark, setDark] = useState(true)
  const toggle = ()=>{
    setDark(!dark)
  }
  return (
    <div className={dark ? "App" : 'light'}>
     <input type='checkbox' onClick={toggle}/>
    </div>
  );
}

export default App;
