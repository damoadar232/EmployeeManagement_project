import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Employeeservice from '../services/Employeeservice';

export default function UpdateEmployee() {

    const navigate = useNavigate()

    const[name,setName]=useState("");
    const[doj,setDoj]=useState("");
    const[department,setDepartment]=useState({deptName:"",designation:""});
    const {id}=useParams();

    const handleCancel = (e) => {
        e.preventDefault();
        navigate('/employees');
      };

      useEffect(()=>{
         Employeeservice.getEmployeeById(id).then(res=>{
            setName(res.data.name);
            setDoj(res.data.doj);
            setDepartment({
                deptName: res.data.dept.deptName,
                designation: res.data.dept.designation

            })
         })
      },[])

      const handleUpdate=(e)=>{
      e.preventDefault();
    
      const updatedHandle={
        name,
        doj,
        dept:{
            deptName: department.deptName,
            designation: department.designation
        }
      }
       Employeeservice.updateEmployee(id,updatedHandle).then(res=>{
       navigate('/employees');
       })
      }

  return (
    <div className='container mt-3'>
        <div>
            <h4 className='text-center'>Update Employee</h4>
            <div className='card-body'>
        
        <label className='my-2'>Name:</label>
        <input type='text' name='name' className='form-control' value={name} onChange={(e)=>setName(e.target.value)} />
       
        <label className='my-2'>Date of Joining:</label>
        <input type='text' name='doj' className='form-control' value={doj} onChange={(e)=>setDoj(e.target.value)}  />
       
        <label className='my-2'>Department Name:</label>
        <input type='text' name='deptName' className='form-control' value={department.deptName} onChange={(e)=>setDepartment({...department,deptName:e.target.value})} />
       

        <label className='my-2'>Designation:</label>
        <input type='text' name='designation' className='form-control' value={department.designation} onChange={(e)=>setDepartment({...department,designation:e.target.value})} />
        
        <button className='btn btn-danger mt-3' onClick={handleCancel}>Cancel</button>
        <button className='btn btn-success mt-3 ms-3' onClick={handleUpdate}>Update</button>
      
            </div>
        </div>
    
    </div>
  )
}
