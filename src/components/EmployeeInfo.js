import React, { useEffect } from 'react'
import { useState } from 'react'
import { Cursor, useTypewriter } from 'react-simple-typewriter'
import { Link } from 'react-router-dom'
import Employeeservice from '../services/Employeeservice'

export default function EmployeeInfo() {

    const [text]=useTypewriter({
        words:["details","list", "info"],
        loops: true,
        typeSpeed:120,
        deleteSpeed:80
    })

    const [employees,setEmployees]=useState([]);

    useEffect(()=>{Employeeservice.getEmployee().then(res=>
      {
      setEmployees(res.data);
      })
      },[])


     const deleteEmployee=(id)=>{
     Employeeservice.deleteEmployee(id).then(res=>{
      Employeeservice.getEmployee().then(res=>{
        setEmployees(res.data);
      
     }).catch(error=>{console.log(error);
     })

     })
     } 
  return (
    <div className='mt-5'>
        <h4 className='text-center'>Employee {text}<Cursor/></h4>
     
     
     <div className='row mt-5'>
     <Link to="/add-employee" className='btn btn-warning col-md-2 mb-3'>Add Employee</Link>
     
     <table className='table table-bordered table-striped' >
        <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>DOJ</th>
                <th>DEPARTMENT</th>
                <th>DESIGNATION</th>
                <th>ACTIONS</th>
            </tr>
        </thead>

        <tbody>
        {
            employees.map(employee =>(
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.doj}</td>
                <td>{employee.dept.deptName}</td>
                <td>{employee.dept.designation}</td>
                <td>
                  <Link to={`/update-employee/${employee.id}`} className='btn btn-secondary'>Update</Link>
                  <button className='btn btn-danger ms-3' onClick={()=>deleteEmployee(employee.id)}>Delete</button>
                </td>
              </tr>  
            ))

        }  
        </tbody>
     </table>
     </div>
    </div>
  )
}
