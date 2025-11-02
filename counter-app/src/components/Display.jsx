import React from 'react'
import './Display.css'

const Display = ({ count }) => {
  return (
    <div className='display'>
        <p>
            {count}
        </p>
    </div>
  )
}

export default Display