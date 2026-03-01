import React,{useState}from'react';

const TicketCard=({ticket,isAdmin=false})=>{
  const [showDetails,setShowDetails]=useState(false);
  const [status,setStatus]=useState(ticket.status);
  const [editingDescription,setEditingDescription]=useState(false);
  const [newDescription,setNewDescription]=useState(ticket.description);
  const updateTicketStatus=(newStatus)=>{
    const tickets=JSON.parse(localStorage.getItem('tickets')||'[]');
    const updatedTickets=tickets.map(t=> 
      t.id===ticket.id?{...t,status:newStatus}:t);
    localStorage.setItem('tickets',JSON.stringify(updatedTickets));
    setStatus(newStatus);
  };
  const updateTicketDescription=()=>{
    const tickets=JSON.parse(localStorage.getItem('tickets')||'[]');
    const updatedTickets=tickets.map(t=> 
      t.id===ticket.id?{ ...t,description:newDescription}:t);
    localStorage.setItem('tickets',JSON.stringify(updatedTickets));
    setEditingDescription(false);};
  const priorityColor={
    High:'priority-high',
    Medium:'priority-medium',
    Low:'priority-low'
  };
  const statusColor={
    Open:'status-open',
    'In Progress':'status-progress',
    Closed:'status-closed'
  };
  return(
    <div className="ticket-card">
      <div className="ticket-header">
        <div className="ticket-id">#{ticket.id.slice(-6)}</div>
        <div className={`priority-badge ${priorityColor[ticket.priority]}`}>
          {ticket.priority}
        </div>
        <div className={`status-badge ${statusColor[status]}`}>
          {status}
        </div>
      </div>
      <h3>{ticket.title}</h3>
      <div className="ticket-meta">
        <span>Created:{new Date(ticket.createdAt).toLocaleDateString()}</span>
        <span>Dept:{ticket.department}</span>
      </div>
      <div className="ticket-actions">
        <button 
          className="btn-small" 
          onClick={()=>setShowDetails(!showDetails)}>
          {showDetails ? 'Hide' : 'Details'}
        </button>
      </div>
      {showDetails&&(
        <div className="ticket-details">
          <div className="description">
            <strong>Description:</strong>
            {editingDescription?(
              <>
                <textarea 
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  rows={3}/>
                <div className="edit-actions">
                  <button className="btn-small btn-success" onClick={updateTicketDescription}>Save</button>
                  <button className="btn-small" onClick={() => setEditingDescription(false)}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <p>{ticket.description}</p>
                <button 
                  className="btn-small btn-outline" 
                  onClick={()=>setEditingDescription(true)}>
                  Edit Description
                </button>
              </>
            )}
          </div>
          {isAdmin&&(
            <div className="admin-controls">
              <strong>Update Status:</strong>
              <select 
                value={status} 
                onChange={(e)=>updateTicketStatus(e.target.value)}
                className="status-select">
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
export default TicketCard;
