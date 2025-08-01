import axios from "axios";
const EMPLOYEE_API="http://localhost:8099/api/v1/employees";

class EmployeeService{
    createEmployee(employee){
      return axios.post(EMPLOYEE_API,employee);
    }

    getEmployee(){
      return axios.get(EMPLOYEE_API);
    }

    getEmployeeById(employeeId){
      return axios.get(EMPLOYEE_API+'/'+employeeId);

    }

    updateEmployee(employeeId,employee){
      return axios.put(EMPLOYEE_API+'/'+employeeId,employee);
    }
    
    deleteEmployee(employeeId){
      return axios.delete(EMPLOYEE_API+'/'+employeeId);
    }

}
export default new EmployeeService();