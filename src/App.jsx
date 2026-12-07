import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ProductCart from './components/productCart'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div>
      <ProductCart name="Macbook pro" price="$1,299.99" description="The ultimate MacBook Pro."/>
     </div>
    </>
  )
}

export default App
