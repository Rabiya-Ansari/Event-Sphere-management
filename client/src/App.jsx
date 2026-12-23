import React from 'react'
import { Route, Routes } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import DashboardLayout from './layout/DashboardLayout'
import LandingScreen from './app/pages/LandingScreen'
import Home from './app/pages/portal/Home'
import RegisterExhibitor from './app/blocks/RegisterExhibitor'
import RegisterAttendee from './app/blocks/RegisterAttendee'
import Login from './app/blocks/Login'


const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<AppLayout />}>
          <Route index element={<LandingScreen />} />
          <Route path='/registerExhibitor' element={<RegisterExhibitor />} />
          <Route path='/registerAttendee' element={<RegisterAttendee />} />
          <Route path='/login' element={<Login />} />
        </Route>

        <Route path='/dashboard' element={<DashboardLayout />}>
          <Route path='home' element={<Home />} />
        </Route>
      </Routes>

    </>
  )
}

export default App