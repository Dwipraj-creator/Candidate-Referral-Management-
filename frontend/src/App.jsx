import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Signup from './pages/signup'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'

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
