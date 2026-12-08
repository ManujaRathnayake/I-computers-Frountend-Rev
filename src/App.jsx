import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ProductCart from './components/productCart'
import HomePage from '../pages/homePage'
import { Route, Routes } from 'react-router-dom'
import ProductsPage from '../pages/productsPage'
import AdminPage from '../pages/adminPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div>
      <Routes>


       <Route path="/" element={<HomePage />} /> 
       <Route path="/products" element={<ProductsPage />} /> 
       <Route path="/admin" element={<AdminPage />} />


       </Routes> 
     </div>
    </>
  )
}

export default App
