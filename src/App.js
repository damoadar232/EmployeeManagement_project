
import React from 'react'
import Navbar from './components/Navbar'
import EmployeeInfo from './components/EmployeeInfo'
import Footer from './components/Footer'
import { BrowserRouter,Route,Routes } from 'react-router-dom'  
import CreateEmployee from './components/CreateEmployee'
import UpdateEmployee from './components/UpdateEmployee'
const App = () => {
  return (
    <div>
      <Navbar/>
      <BrowserRouter>
      <div className='container mt-3'>
       <Routes>
        <Route exact path='/' element={<EmployeeInfo/>}></Route>
        <Route path='/employees' element={<EmployeeInfo/>}> </Route>
        <Route path='/add-employee' element={<CreateEmployee/>}></Route>
        <Route path='/update-employee/:id' element={<UpdateEmployee/>}></Route>
       </Routes>
      </div>
      </BrowserRouter>
      <Footer/>
    </div>
  )
}

export default App
