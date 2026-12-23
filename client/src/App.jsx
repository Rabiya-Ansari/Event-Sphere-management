import React from 'react'
import { Route, Routes } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import DashboardLayout from './layout/DashboardLayout'
import LandingScreen from './app/pages/LandingScreen'
import Home from './app/pages/portal/Home'


const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<AppLayout />}>
          <Route index element={<LandingScreen />} />
        </Route>

        <Route path='/dashboard' element={<DashboardLayout />}>
          <Route path='home' element={<Home/>} />
        </Route>
      </Routes>

    </>
  )
}

export default App