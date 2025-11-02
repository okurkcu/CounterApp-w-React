import React from 'react'
import './Button.css'

const Button = ({ count, setCount, operator }) => {
  return (
    <div>
        {operator === '+' && (
            <button className='count-btn' onClick={() => setCount(count + 1)}>+</button>
        )}
        {operator === '-' && (
            <button className='count-btn' onClick={() => setCount(count - 1)}>-</button>
        )}
        {operator === 'Reset' && (
            <button className='count-btn' onClick={() => setCount(0)}>Reset</button>
        )}
    </div>
  )
}

export default Button