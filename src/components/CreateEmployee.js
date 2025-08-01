import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Employeeservice from '../services/Employeeservice';

export default function CreateEmployee() {
  const [employee, setEmployee] = useState({
    name: '',
    doj: '',
    dept: {
      deptName: '',
      designation: '' // ✅ Fixed spelling
    }
  });

  const [errors, setErrors] = useState({
    name: '',
    doj: '',
    dept: {
      deptName: '',
      designation: ''
    }
  });

  const navigate = useNavigate();

  const formatDate = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleCancel = (e) => {
    e.preventDefault();
    navigate('/employees');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEmployee((prevEmployee) => {
      if (name === 'name' || name === 'doj') {
        return { ...prevEmployee, [name]: value };
      } else {
        return {
          ...prevEmployee,
          dept: {
            ...prevEmployee.dept,
            [name]: value
          }
        };
      }
    });
  };

  const validForm = () => {
    const tempErrors = {};
    let isValidate = true;

    if (!employee.name) {
      tempErrors.name = 'Name is required';
      isValidate = false;
    }

    if (!employee.doj) {
      tempErrors.doj = 'DOJ is required';
      isValidate = false;
    }

    if (!employee.dept.deptName) {
      tempErrors.dept = { ...tempErrors.dept, deptName: 'Department Name is required' };
      isValidate = false;
    }

    if (!employee.dept.designation) {
      tempErrors.dept = { ...tempErrors.dept, designation: 'Designation is required' };
      isValidate = false;
    }

    setErrors(tempErrors);
    return isValidate;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validForm()) {
      const formattedDate = formatDate(employee.doj);
      const employeeData = { ...employee, doj: formattedDate };
      console.log('Form is valid, submitting', JSON.stringify(employeeData));

      Employeeservice.createEmployee(employeeData).then((res) => {
        navigate('/employees');
      });
    } else {
      console.log('Form is invalid');
    }
  };

  return (
    <div className='container'>
      <h4 className='text-center'>Add Employee</h4>
      <div>
        <label className='my-2'>Name:</label>
        <input type='text' name='name' className='form-control' value={employee.name} onChange={handleChange} />
        {errors.name && <div className="text-danger">{errors.name}</div>}

        <label className='my-2'>Date of Joining:</label>
        <input type='date' name='doj' className='form-control' value={employee.doj} onChange={handleChange} />
        {errors.doj && <div className="text-danger">{errors.doj}</div>}

        <label className='my-2'>Department Name:</label>
        <input type='text' name='deptName' className='form-control' value={employee.dept.deptName} onChange={handleChange} />
        {errors.dept?.deptName && <div className="text-danger">{errors.dept.deptName}</div>}

        <label className='my-2'>Designation:</label>
        <input type='text' name='designation' className='form-control' value={employee.dept.designation} onChange={handleChange} />
        {errors.dept?.designation && <div className="text-danger">{errors.dept.designation}</div>}

        <button className='btn btn-danger mt-3' onClick={handleCancel}>Cancel</button>
        <button className='btn btn-success mt-3 ms-3' onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
}
