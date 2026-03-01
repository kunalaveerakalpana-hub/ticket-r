import React from "react";
import "./Dashboard.css";
const Dashboard=({setCurrentPage,currentUser})=>{
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Welcome,{currentUser?.name}</h2>
        <div className="user-details">
          <p><strong>ID:</strong> {currentUser?.employeeId}</p>
          <p><strong>Department:</strong> {currentUser?.department}</p>
        </div>
      </div>
      <div className="dashboard-grid">
        <div className="dashboard-card"
          onClick={()=>setCurrentPage("submit-ticket")}>
          <h3>Submit Ticket</h3>
          <p>Report a new technical issue</p>
        </div>
        <div className="dashboard-card"
          onClick={() => setCurrentPage("my-tickets")}>
          <h3>My Tickets</h3>
          <p>Check submitted tickets</p>
        </div>
        <div className="dashboard-card"
          onClick={()=>setCurrentPage("profile")}>
          <h3>Profile</h3>
          <p>View your information</p>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;