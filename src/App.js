import logo from './logo.svg';
import './App.css';
import { useContext, useState } from 'react';
import { ThemeContext } from './themeprovider';

function App() {
  const {dark, toggle} = useContext(ThemeContext)
  return (
    <div className={dark ? "App" : 'light'}>
     <input type='checkbox' onClick={toggle}/>
    </div>
  );
}

export default App;

// step 4 : use the context rather logic from themeprovider 
