import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Component1/Navbar'
import Home from './Component1/Home'
import About from './Component1/About'
import Contact from './Component1/Contact'

export default function App() {
  return (
    <div>
      <h1>Welcome to React-router</h1>
      <BrowserRouter>
      <Navbar />
      
      <Routes>
      <Route path="/" element ={<Home />}></Route>
      <Route path="/about" element ={<About />}></Route>
      <Route path="/contact" element ={<Contact />}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  );
}





