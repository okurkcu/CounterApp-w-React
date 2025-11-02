import { useState } from 'react'
import Button from './components/Button'
import Display from './components/Display'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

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
