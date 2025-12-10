import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Welcome from './welcome.jsx'
import { Button } from './Button.jsx'
import './App.css'


function App() {
  return (
    <div>
      <h1>Hola Mundo</h1>
      <h2>This is Simon learning React</h2>
      <Welcome />
      <Button />
    </div>
  )
}

export default App
