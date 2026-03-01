import React,{useState}from 'react';
const TicketForm=({onSubmit})=>{
  const [formData,setFormData]=useState({
    title:'',
    description:'',
    priority:'Medium',
    department:'IT'
  });
  const handleSubmit=(e)=>{
    e.preventDefault();
    onSubmit(formData);
    setFormData({ title:'',description:'',priority:'Medium',department:'IT'});
  };
  return(
    <form onSubmit={handleSubmit} className="ticket-form">
      <div className="form-group">
        <label>Issue Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e)=>setFormData({...formData, title: e.target.value})}
          required
          maxLength={100}
        />
      </div>
      <div className="form-group">
        <label>Description *</label>
        <textarea
          value={formData.description}
          onChange={(e)=>setFormData({...formData, description: e.target.value})}
          required
          rows={5}
          maxLength={1000}
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Priority *</label>
          <select
            value={formData.priority}
            onChange={(e) => setFormData({...formData, priority: e.target.value})}
            required>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div className="form-group">
          <label>Department</label>
          <select
            value={formData.department}
            onChange={(e)=>setFormData({...formData, department:e.target.value})}>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
          </select>
        </div>
      </div>
      <button type="submit" className="btn-primary btn-large">Submit Ticket</button>
    </form>
  );
};
export default TicketForm;
