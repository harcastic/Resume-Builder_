import React from 'react'
import { Routes, Route } from 'react-router-dom';
import  LandingPage  from './pages/LandingPage';
import userProvider from './context/userContext';


const App= () => {

  return (
    <UserProvider>
      <Routes>
      <Route path='/' element={<LandingPage />}/>
    </Routes>
    </UserProvider>
    
  )
}

export default App
