import React, { useState } from "react";
import TicketForm from "../components/TicketForm";
import "./SubmitTicket.css";
const SubmitTicket=({setCurrentPage,currentUser})=>{
  const [tickets,setTickets]=useState(()=>{
    const saved=localStorage.getItem("tickets");
    return saved?JSON.parse(saved):[];
  });
  const handleTicketSubmit=(ticketData)=>{
    const newTicket={
      id: Date.now().toString(),...ticketData,
      employeeId:currentUser.employeeId,
      employeeEmail:currentUser.email,
      employeeName:currentUser.name,
      status:"Open",
      createdAt: new Date().toISOString(),
    };
    const updatedTickets=[newTicket, ...tickets];
    setTickets(updatedTickets);
    localStorage.setItem("tickets", JSON.stringify(updatedTickets));
    alert("Ticket Submitted Successfully!");
    setCurrentPage("dashboard");
  };
  return(
    <div className="submit-container">
      <div className="submit-header">
        <h2>Submit New IT Ticket</h2>
        <button
          className="back-btn"
          onClick={() => setCurrentPage("dashboard")}>Back to Dashboard
        </button>
      </div>
      <div className="ticket-form-wrapper">
        <TicketForm onSubmit={handleTicketSubmit} />
      </div>
    </div>
  );
};
export default SubmitTicket;