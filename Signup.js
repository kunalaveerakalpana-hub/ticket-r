import React,{ useState}from "react";
import "./Signup.css";
const Signup=({setCurrentPage,setCurrentUser})=>{
  const [formData,setFormData]=useState({
    name:"",
    email:"",
    password:"",
    department:"",
    employeeId:""
  });
  const[error, setError]=useState("");
  const handleSubmit=(e)=>{
    e.preventDefault();
    if(!formData.name||!formData.email||!formData.password||!formData.department){
      setError("All fields are required");
      return;
    }
    if(formData.password.length<6){
      setError("Password must be at least 6 characters");
      return;
    }
    const employees=JSON.parse(localStorage.getItem("employees"))||[];
    if (employees.find(emp=>emp.email===formData.email)){
      setError("Email already registered");
      return;
    }
    const newEmployeeId=formData.employeeId||`EMP${Date.now().toString().slice(-5)}`;const newEmployee = {...formData,
      employeeId: newEmployeeId
    };
    employees.push(newEmployee);
    localStorage.setItem("employees", JSON.stringify(employees));
    localStorage.setItem("currentUser",JSON.stringify(newEmployee));
    setCurrentUser(newEmployee);
    setCurrentPage("dashboard");
  };
  return(
    <div className="signup-container">
      <div className="signup-card">
        <h2>Employee Registration</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e)=>
              setFormData({ ...formData,name: e.target.value})
            }
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e)=>
              setFormData({ ...formData,email: e.target.value })
            }/>
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e)=>setFormData({ ...formData, password: e.target.value })
            }/>
          <select
            value={formData.department}
            onChange={(e)=>
              setFormData({ ...formData, department: e.target.value })
            }>
            <option value="">Select Department</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
          </select>
          <input
            type="text"
            placeholder="Employee ID (Optional)"
            value={formData.employeeId}
            onChange={(e)=>
              setFormData({...formData,employeeId: e.target.value})}/>{error && <p className="error">{error}</p>}
          <button type="submit">
            Register & Login
          </button>
        </form>
        <p>
          Already have an account?
          <span onClick={()=>setCurrentPage("login")}>{" "}Login
          </span>
        </p>
      </div>
    </div>
  );
};
export default Signup;