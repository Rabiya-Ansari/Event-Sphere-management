import React from 'react'
import Navbar from '../app/base/Navbar'
import Footer from '../app/base/Footer'
import { Outlet } from 'react-router-dom'

const AppLayout = () => {
  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}

export default AppLayout