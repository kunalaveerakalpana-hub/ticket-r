import React,{useState,useEffect}from "react";
import TicketCard from "../components/TicketCard";
import "./MyTickets.css";
const MyTickets=({currentUser})=>{
  const[tickets,setTickets]=useState([]);
  const[filter,setFilter]=useState("All");
  useEffect(()=>{
    const savedTickets=JSON.parse(localStorage.getItem("tickets"))||[];
    const userTickets=savedTickets.filter(
      (ticket)=>ticket.employeeId===currentUser.employeeId);setTickets(userTickets);}, [currentUser]);const filteredTickets = tickets.filter(
    (ticket)=>filter==="All"||ticket.status===filter);
  return(
    <div className="mytickets-container">
      <div className="tickets-header">
        <h2>My Tickets ({filteredTickets.length})</h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Closed">Closed</option>
        </select>
      </div>
      <div className="tickets-grid">
        {filteredTickets.length===0?(
          <div className="no-ticket">No tickets found </div>):(filteredTickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              isAdmin={false}/>))
        )}
      </div>
    </div>
  );
};
export default MyTickets;