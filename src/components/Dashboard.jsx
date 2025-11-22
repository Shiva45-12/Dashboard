import React, { useState } from "react";
import "./Dashboard.css";
import Users from "./Users";
import { Link, useNavigate } from "react-router-dom";
import ChangePass from "./ChangePass";
import Orders from "./Orders";
import Category from "./Category";
import Products from "./Products";
// import Settings from "./Settings";
import Support from "./Support";
import Swal from "sweetalert2";


//  data for the dashboard
const userData = {
  name: "Mr. Shiva",
  email: "sv575014@gmail.com",
  role: "Administration",
};

const storeData = [
  { title: "Total Users", value: "2,842", change: "+12%" },
  { title: "Total Revenue", value: "$24,751", change: "+18%" },
  { title: "New Orders", value: "1,427", change: "-3%" },
  { title: "Support Tickets", value: "56", change: "+4%" },
];

const recentActivities = [
  { user: "Wednesday", action: "Placed a New Order", time: "2 min ago" },
  { user: "Enid", action: "Updated Payment method", time: "15 min ago" },
  { user: "Agnes", action: "Completed a purchase", time: "32 min ago" },
  { user: "Tielor", action: "Submitted a support ticket", time: "1 hours ago" },
];

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activepage, setActivePage] = useState("dashboard");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const navigate = useNavigate();

  // theme 
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  // logout handle function
  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out from your account!",
      icon: "warning",
      showCancelButton:true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire("Logged Out!", "You have been logged out.", "success");
        navigate("/login");
      }
    });
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const renderContent = () => {
    switch (activepage) {
      case "dashboard":
        return (
          <>
            {/* stats card */}
            <div className="stats-grid">
              {storeData.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-info">
                    <h3>{stat.value}</h3>
                    <p>{stat.title}</p>
                  </div>
                  <div
                    className={`stat-change ${stat.change.includes("+") ? "positive" : "negative"
                      }`}
                  >
                    {stat.change}
                  </div>
                </div>
              ))}
            </div>

            {/* charts and activity */}
            <div className="content-grid">
              <div className="chart-container">
                <div className="chart-header">
                  <h3>Revenue Overview</h3>
                  <select defaultValue="last-week">
                    <option value="last-week">Last Week</option>
                    <option value="last-month">Last Month</option>
                    <option value="last-year">Last Year</option>
                  </select>
                </div>
                <div className="chart-placeholder">
                  <div className="chart-bars">
                    <div className="bar" style={{ height: "60%" }}></div>
                    <div className="bar" style={{ height: "45%" }}></div>
                    <div className="bar" style={{ height: "75%" }}></div>
                    <div className="bar" style={{ height: "50%" }}></div>
                    <div className="bar" style={{ height: "65%" }}></div>
                    <div className="bar" style={{ height: "80%" }}></div>
                    <div className="bar" style={{ height: "70%" }}></div>
                    <div className="bar" style={{ height: "50%" }}></div>
                    <div className="bar" style={{ height: "65%" }}></div>
                    <div className="bar" style={{ height: "80%" }}></div>
                    <div className="bar" style={{ height: "70%" }}></div>
                  </div>
                </div>
              </div>

              <div className="activity-container">
                <div className="activity-header">
                  <h3>Recent Activity</h3>
                  <a href="#view-all">View All</a>
                </div>
                <div className="activity-list">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="activity-item">
                      <div className="activity-avatar">
                        {activity.user.charAt(0)}
                      </div>
                      <div className="activity-details">
                        <p>
                          <span className="activity-user">{activity.user}</span>
                          &nbsp;{activity.action}
                        </p>
                        <span className="activity-time">{activity.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions + Events */}
            <div className="additional-section">
              <div className="quick-actions">
                <h3>Quick Actions</h3>
                <div className="action-buttons">
                  <button className="action-btn">Add Product</button>
                  <button className="action-btn">Generate Report</button>
                  <button className="action-btn">Send Message</button>
                  <button className="action-btn">Manage Users</button>
                </div>
              </div>
              <div className="upcoming-events">
                <h3>Upcoming Events</h3>
                <div className="event-item">
                  <div className="event-date">
                    <span className="event-day">15</span>
                    <span className="event-month">Sep</span>
                  </div>
                  <div className="event-details">
                    <p>Team Meeting</p>
                    <span>10:00 AM - Conference Room</span>
                  </div>
                </div>
                <div className="event-item">
                  <div className="event-date">
                    <span className="event-day">18</span>
                    <span className="event-month">Sep</span>
                  </div>
                  <div className="event-details">
                    <p>Product Launch</p>
                    <span>2:00 PM - Main Hall</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        );

      // switch case----

      case "users":
        return <Users />;
      case "orders":
        return <Orders />;
      case "changepassword":
        return <ChangePass />
      case "category":
        return <Category />
      case "products":
        return <Products />
      case "setting":
  
        return(
          <div 
          style={{
            textAlign:"center"
          }}
           className="theme-setting">
            <h2>Change Theme</h2>
            <button
            style={{
              margin:"10px",
              borderRadius:"8px",
              width:"100px",
              fontWeight:"bold"
            }}
             onClick={()=>setTheme('light')} className="action-btn">light<i class="fa-solid fa-lightbulb"></i></button>
            <button 
             style={{
              margin:"10px",
              borderRadius:"8px",
              width:"100px",
              fontWeight:"bold"
            }}
            onClick={()=>setTheme('dark')} className="action-btn">Dark<i class="fa-solid fa-moon"></i></button>
          </div>
        )
      case "support":
        return <Support />
      default:
        return (
          <div>
            <h1>Page Not Found</h1>
          </div>
        );

    }
  };

  return (
    <div
      className={`dashboard-container ${sidebarOpen ? "sidebar-open" : "sidebar-collapsed"} ${theme}-theme`}
    >
      <div className='sidebar'>
        <div className="sidebar-header">
          <h2>Dashboard</h2>
          <button className="sidebar-toggle" onClick={toggleSidebar}>
            ☰
          </button>
        </div>
        <nav className="sidebar-nav">
          <ul>
            <li className={activepage === "dashboard" ? "active" : ""}>
              <a href="#dashboard" onClick={() => setActivePage("dashboard")}>
                <i className="fa-solid fa-chart-line"></i>
                <span>Dashboard</span>
              </a>
            </li>
            <li className={activepage === "users" ? "active" : ""}>
              <a href="#users" onClick={() => setActivePage("users")}>
                <i className="fa-solid fa-users"></i>
                <span>Users</span>
              </a>
            </li>
            <li className={activepage === "orders" ? "active" : ""}>
              <a href="#orders" onClick={() => setActivePage("orders")}>
                <i className="fa-solid fa-shopping-cart"></i>
                <span>Orders</span>
              </a>
            </li>
            <li className={activepage === "category" ? "active" : ""}>
              <a href="#category" onClick={() => setActivePage("category")}>
                <i className="fa-solid fa-tags"></i>
                <span>Category</span>
              </a>
            </li>
            <li className={activepage === "products" ? "active" : ""}>
              <a href="#products" onClick={() => setActivePage("products")}>
                <i className="fa-solid fa-box"></i>
                <span>Products</span>
              </a>
            </li>
            <li className={activepage === "setting" ? "active" : ""}>
              <a href="#setting" onClick={() => setActivePage("setting")}>
                <i className="fa-solid fa-cog"></i>
                <span>Setting</span>
              </a>
            </li>
            <li className={activepage === "support" ? "active" : ""}>
              <a href="#support" onClick={() => setActivePage("support")}>
                <i className="fa-solid fa-headset"></i>
                <span>Support</span>
              </a>
            </li>
            <li className={activepage === "changepassword" ? "active" : ""}>
              <a href="#changepassword" onClick={() => setActivePage("changepassword")}>
                <i className="fa-solid fa-key"></i>
                <span>Change Password</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="main-content">
        <header className="dashboard-header">
          <div className="header-left">
            <h1>Welcome back, <span style={{ color: "red" }}>{userData.name}</span></h1>
            <p>Here's what's happening with your store today</p>
          </div>
          <div className="header-right">
            <div className="search-bar">
              <input type="text" placeholder="Search...." />
            </div>
            <div className="user-menu">
              <div className="user-info">
                <span className="user-name">{userData.name}</span>
                <span className="user-role" style={{ color: "red" }}>{userData.email}</span>
              </div>
              <div
                className="user-avatar"
                onClick={() => setIsFormOpen(!isFormOpen)}
              >
                {userData.name.charAt(0)}
              </div>

              {isFormOpen && (
                <div className="popup-form">
                  <button
                    className="close-btn"
                    onClick={() => setIsFormOpen(false)}
                  >
                    ✕
                  </button>
                  <h3>Hello, <span style={{ color: "blue" }}>{userData.name}</span></h3>
                  <p>{userData.email}</p>
                  <button className="logout-btn" onClick={handleLogout} style={{
                  }}><Link to="/login" style={{
                    textDecoration: "none",
                    color: "white",
                    fontWeight: "bold"
                  }}>Logout</Link> </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {renderContent()}
      </div>
    </div>
  );
};

export default Dashboard;
