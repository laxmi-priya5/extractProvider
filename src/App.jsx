import { useState , useContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import WelcomePanel from './components/WelcomePanel'
import { ThemeContext } from './contexts/ThemeContext'

function App() {

const { theme, setTheme } = useContext(ThemeContext);
  return (
    <>
    
     <WelcomePanel/>
     <label>
      <input
      type="checkbox"
      checked={theme === 'dark'}
      onChange={(e)=>setTheme(e.target.checked?'dark':'light')}
      
      />
      Use dark mode
    
     </label>
    
    </>
  )
}

export default App
