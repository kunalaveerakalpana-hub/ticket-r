import React from "react";
import "./AdminSidebar.css";

const AdminSidebar=({filter,setFilter,searchId,setSearchId})=>{
  return(
    <div className="admin-sidebar">
      <h3>Filters</h3>
      <div className="filter-group">
        <label>Priority</label>
        <select
          value={filter.priority}
          onChange={(e)=>
            setFilter({ ...filter, priority: e.target.value })
          }
        >
          <option value="All">All</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>
      <div className="filter-group">
        <label>Department</label>
        <select
          value={filter.department}
          onChange={(e)=>
            setFilter({ ...filter, department: e.target.value })
          }
        >
          <option value="All">All</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
        </select>
      </div>
      <div className="filter-group">
        <label>Status</label>
        <select
          value={filter.status}
          onChange={(e)=>
            setFilter({ ...filter, status: e.target.value })
          }
        >
          <option value="All">All</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Closed">Closed</option>
        </select>
      </div>
      <div className="filter-group">
        <label>Search Ticket ID</label>
        <input
          type="text"
          placeholder="Enter Ticket ID"
          value={searchId}
          onChange={(e)=>setSearchId(e.target.value)}
        />
      </div>
    </div>
  );
};
export default AdminSidebar;