import { useState, useEffect } from 'react'
import Button from './components/Button'
import Display from './components/Display'
import './App.css'

function App() {
  const numCount = () => Number(localStorage.getItem('Count')) || 0;  

  const [count, setCount] = useState(numCount());

  useEffect(() => {
    localStorage.setItem('Count', count);
    console.log('Count has been added to the local storage: ', count);
  }, [count])

  return (
    <div className='wrapper'>
      <Display count={count} />
      <div className='btn-container'>
        <Button count={count} setCount={setCount} operator='+' />
        <Button count={count} setCount={setCount} operator='-' />
        <Button count={count} setCount={setCount} operator='Reset' />
      </div>
    </div>
  )
}

export default App
