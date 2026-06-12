import React from 'react'
import Header from './components/Header'
import Product from './components/Product'
import "./App.css"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import CartList from './components/CartList'

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Product />} />
        <Route path='/cart' element={<CartList />} />
      </Routes>
    </BrowserRouter>
  )
}
