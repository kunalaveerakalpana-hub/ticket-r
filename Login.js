import React, {useState} from "react";
import "./Login.css";
const Login=({setCurrentPage,setCurrentUser,setIsAdmin})=>{
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  const[error, setError]=useState("");
  const handleSubmit=(e)=>{
    e.preventDefault();
    if (email==="admin@techserve.com" && password==="admin123"){
      const adminUser={email,isAdmin:true};
      localStorage.setItem("currentUser",JSON.stringify(adminUser));
      setCurrentUser(adminUser);
      setIsAdmin(true);
      setCurrentPage("admin-dashboard");
      return;
    }
    const employees=JSON.parse(
      localStorage.getItem("employees")||"[]"
    );
    const user=employees.find(
      (emp)=>emp.email===email&&emp.password===password);
    if(user){
      const loginUser={...user,isAdmin:false};
      localStorage.setItem("currentUser",JSON.stringify(loginUser));
      setCurrentUser(loginUser);
      setIsAdmin(false);
      setCurrentPage("dashboard");
    } else{
      setError("Invalid Email or Password");
    }
  };
  return(
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to your account</p>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required/>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required/>
          {error&&<p className="error">{error}</p>}<button type="submit">Login</button>
        </form>
        <p>
          Don't have an account?{" "}
          <span onClick={()=>setCurrentPage("signup")}>
            Sign Up
          </span>
        </p>
        <div className="admin-info">
          <b>Admin Login:</b><br/>
          admin@techserve.com/admin123
        </div>
      </div>
    </div>
  );
};
export default Login;