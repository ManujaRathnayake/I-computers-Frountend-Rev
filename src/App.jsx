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
import LoginPage from '../pages/loginPage'
import { Toaster } from 'react-hot-toast'
import AdminProductsPage from '../pages/admin/adminProductsPage'
import AdminAddProducts from '../pages/admin/adminAddProductPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div>
      <Toaster position='top-center'/>
      <Routes>


       <Route path="/" element={<HomePage />} /> 
       <Route path="/products" element={<ProductsPage />} /> 
       <Route path="/admin/*" element={<AdminPage />} />
       <Route path="/login" element={<LoginPage />} />


       </Routes> 
     </div>
    </>
  )
}

export default App
