import React from 'react'
import { Route, Routes } from 'react-router-dom'

import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import Signup from "./pages/Signup_temp"

const App = () => {
  return (
    <>
    <Routes>
      <Route path='/' element={<Signup/>}/>
      <Route path='/login' element={<Login/>} />
      <Route path='/dashboard' element= {<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
    </Routes>
    </>
  )
}

export default App
