import React from 'react'
import { Route, Routes } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import DashboardLayout from './layout/DashboardLayout'
import LandingScreen from './app/pages/LandingScreen'
import Home from './app/pages/portal/Home'
import RegisterExhibitor from './app/pages/RegisterExhibitor'
import RegisterAttendee from './app/pages/RegisterAttendee'
import Login from './app/pages/Login'
import ExpoManagement from './app/pages/portal/ExpoManagement'
import FloorPlan from './app/pages/portal/FloorPlan'
import BoothManagement from './app/pages/portal/BoothManagement'
import Exhibitors from './app/pages/portal/Exhibitors'
import Applications from './app/pages/portal/Applications'
import ScheduleBuilder from './app/pages/portal/ScheduleBuilder'
import Attendees from './app/pages/portal/Attendees'
import AnalyticsReports from './app/pages/portal/AnalyticsReports'
import Feedback from './app/pages/portal/Feedback'
import Documentation from './app/pages/portal/Documentation'
import AdminSettings from './app/pages/portal/AdminSettings'
import AdminHelp from './app/pages/portal/AdminHelp'
import AdminSearch from './app/pages/portal/AdminSearch'

import BoothSelection from './app/pages/portal/exibitor/BoothSelection'
import Communication from './app/pages/portal/exibitor/Communication'
import CompanyDocuments from './app/pages/portal/exibitor/CompanyDocuments'
import CompanyProfile from './app/pages/portal/exibitor/CompanyProfile'
import ExhibitorHelp from './app/pages/portal/exibitor/ExhibitorHelp'
import ExhibitorSettings from './app/pages/portal/exibitor/ExhibitorSettings'
import ExpoApplications from './app/pages/portal/exibitor/ExpoApplications'
import ExhibitorFloorPlan from './app/pages/portal/exibitor/FloorPlan'


const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<AppLayout />}>
          <Route index element={<LandingScreen />} />

        </Route>


        <Route path='/portal' element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="expos" element={<ExpoManagement />} />
          <Route path="floor-plan" element={<FloorPlan />} />
          <Route path="booths" element={<BoothManagement />} />
          <Route path="exhibitors" element={<Exhibitors />} />
          <Route path="applications" element={<Applications />} />
          <Route path="schedule" element={<ScheduleBuilder />} />
          <Route path="attendees" element={<Attendees />} />
          <Route path="analytics" element={<AnalyticsReports />} />
          <Route path="feedback" element={<Feedback />} />
          <Route path="documentation" element={<Documentation />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="help" element={<AdminHelp />} />
          <Route path="search" element={<AdminSearch />} />


          <Route path='exhibitor'>
            <Route index element={<CompanyProfile />} />
            <Route path='profile' element={<CompanyProfile />} />
            <Route path='applications' element={<ExpoApplications />} />
            <Route path='booth-selection' element={<BoothSelection />} />
            <Route path='floor-plan' element={<ExhibitorFloorPlan />} />
            <Route path='communication' element={<Communication />} />
            <Route path='documents' element={<CompanyDocuments />} />
            <Route path='settings' element={<ExhibitorSettings />} />
            <Route path='help' element={<ExhibitorHelp />} />
          </Route>
        </Route>

        <Route path='/registerExhibitor' element={<RegisterExhibitor />} />
        <Route path='/registerAttendee' element={<RegisterAttendee />} />
        <Route path='/login' element={<Login />} />
      </Routes>

    </>
  )
}

export default App