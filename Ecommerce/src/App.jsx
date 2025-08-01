import React from 'react'
import {BrowserRouter as Router,Routes,Route}from 'react-router-dom'
import { Home } from './Pages/Home'
import {About} from './Pages/About'
import {Account} from './Account'
import Contact from './Contact'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/About' element={<About/>}/>
          <Route path='/Account' element={<Account/>}/>
           <Route path='/Conatct' element={<Contact/>}/>
      </Routes>
    </Router>
  )
}

export default App