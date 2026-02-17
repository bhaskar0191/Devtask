import React from 'react'
import {Route, Routes} from 'react-router-dom'
import Homepage from './pages/Homepage.jsx'
import Profilepage from './components/Profilepage.jsx'
import Leandingpage from './components/Leandingpage.jsx'
import Createpage from './components/Createpage.jsx'
import Loginpage from './components/Loginpage.jsx'
import HomepageOne from './components/HomepageOne.jsx'
import HomepageTwo from './components/HomepageTwo.jsx'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Homepage/>} />
        <Route path='/leandingpage' element={<Leandingpage/>} />
        <Route path='/createpage' element={<Createpage />} />
        <Route path='/loginpage' element ={<Loginpage/>} />
        <Route path='/profilepage' element={<Profilepage/>} />
        <Route path='/homepageOne' element={<HomepageOne/>} />
        <Route path='/homepageTwo' element={<HomepageTwo/>} />
      </Routes>
    </div>
  )
}

export default App