import React,{useContext} from 'react'
import { ThemeContext } from '../contexts/ThemeContext'
function Button({children , disabled , onClick}) {
  const {theme} = useContext(ThemeContext);
  return (
    <div>
        <button 
        className={`button-${theme}`}
        disabled={disabled}
        onClick={onClick}
        >
        {children}
        </button>
    </div>
  )
}

export default Button