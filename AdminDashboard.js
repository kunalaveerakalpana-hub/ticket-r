import React,{useState,useEffect}from 'react';
import TicketCard from'../components/TicketCard';
import AdminSidebar from'../components/AdminSidebar';
const AdminDashboard=({currentUser})=>{
  const[tickets,setTickets]=useState([]);
  const[employeesList,setEmployeesList]=useState([]);
  const[filter,setFilter]=useState({priority:'All',department:'All',status:'All'});
  const[searchId,setSearchId]=useState('');
  useEffect(() => {
    const savedTickets=JSON.parse(localStorage.getItem('tickets')||'[]');
    setTickets(savedTickets);
    const savedEmployees=JSON.parse(localStorage.getItem('employees')||'[]');
    setEmployeesList(savedEmployees);
  },[]);
  const filteredTickets=tickets.filter(ticket => {
    const matchesPriority=filter.priority==='All'||ticket.priority===filter.priority;
    const matchesDepartment=filter.department==='All'||ticket.department===filter.department;
    const matchesStatus=filter.status==='All' || ticket.status===filter.status;
    const matchesSearch=!searchId||ticket.id.includes(searchId);
    return matchesPriority&&matchesDepartment&&matchesStatus&&matchesSearch;
  });
  return(
    <div className="admin-dashboard">
      <AdminSidebar 
        filter={filter}
        setFilter={setFilter}
        searchId={searchId}
        setSearchId={setSearchId}
      />
      <div className="admin-content">
        <div className="page-header">
          <h2>IT Admin Dashboard</h2>
          <div className="stats">
            <div className="stat-card">
              <div className="stat-number">{tickets.filter(t => t.status === 'Open').length}</div>
              <div className="stat-label">Open Tickets</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{tickets.filter(t => t.status === 'In Progress').length}</div>
              <div className="stat-label">In Progress</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{tickets.filter(t => t.status === 'Closed').length}</div>
              <div className="stat-label">Closed</div>
            </div>
          </div>
        </div>
        <div className="tickets-section">
          <h3>All Tickets ({filteredTickets.length})</h3>
          <div className="tickets-grid">
            {filteredTickets.length===0?(
              <div className="no-tickets">No tickets submitted yet.</div>
            ) : (
              filteredTickets.map(ticket =>(
                <TicketCard key={ticket.id}ticket={ticket}isAdmin={true}/>
              ))
            )}
          </div>
        </div>
        <div className="employees-section">
          <h3>Registered Employees({employeesList.length})</h3>
          <div className="employees-grid">
            {employeesList.length===0?(
              <div className="no-tickets">No employees registered yet.</div>
            ) : (
              employeesList.map(emp => (
                <div key={emp.employeeId} className="employee-card">
                  <div className="employee-name">{emp.name}</div>
                  <div className="employee-email">{emp.email}</div>
                  <div className="employee-meta">
                    <span>ID: {emp.employeeId}</span>
                    <span>Dept: {emp.department}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;
