import React from 'react'
import { Routes, Route } from 'react-router-dom'

// universal
import Nav from './components/Nav'
import Footer from './components/Footer'

// pages
import HomePage from './pages/HomePage'
import ContactMePage from './pages/ContactMePage'
import AboutMePage from './pages/AboutMePage'

const App = () => {
  return (
    <div className='epilogue-font m-0!'>

      <Nav />

      <Routes>
        <Route path='/' element={<HomePage/>}></Route>
        <Route path='/contact_me' element={<ContactMePage />}></Route>
        <Route path='/about_me' element={<AboutMePage />}></Route>
      </Routes>

      <Footer />

    </div>

  )
}

export default App

