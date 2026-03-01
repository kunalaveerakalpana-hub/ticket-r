import React from "react";
import "./Navbar.css";

const Navbar=({
  currentPage,
  setCurrentPage,
  onLogout,
  isAdmin,
})=>{
  return(
    <nav className="navbar">
      <div className="nav-brand"onClick={() => setCurrentPage("dashboard")}>TechServe IT HelpDesk</div>
      {currentPage!=="login" &&currentPage!=="signup" &&(
          <div className="nav-links">
            <button className={`nav-btn ${currentPage==="dashboard"? "active": "" }`}
              onClick={()=>setCurrentPage("dashboard")}>Dashboard</button>
            <button className={`nav-btn ${currentPage==="submit-ticket"? "active": ""}`}
              onClick={()=>setCurrentPage("submit-ticket")}>Submit Ticket</button>
            <button className={`nav-btn ${ currentPage==="my-tickets"? "active": ""}`}
              onClick={()=>setCurrentPage("my-tickets")}>My Tickets</button>
            {isAdmin&&(
              <button className={`nav-btn ${currentPage==="admin-dashboard"? "active": "" }`}
                onClick={()=>setCurrentPage("admin-dashboard" )}> Admin Panel</button>
            )}
            <button className="nav-btn logout" onClick={onLogout}>Logout</button>
          </div>
        )}
    </nav>
  );
};
export default Navbar;