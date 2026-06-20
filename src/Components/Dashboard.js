// src/pages/Dashboard.js
import React, { useState } from 'react';
import { FaBars } from 'react-icons/fa'; // FontAwesome icon for the hamburger menu
import Sidebar from './Sidebar'; // Import the Sidebar component
import '../CSSFiles/Dashboard.css';
import { useLocation } from 'react-router-dom';

function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const location = useLocation();
  const { userName } = location.state || {};
  return (
    <div className="d-flex" id="wrapper">
      <Sidebar isSidebarOpen={isSidebarOpen} />

      <div id="page-content-wrapper" className={isSidebarOpen ? 'shift' : ''}>
        <nav className="navbar navbar-expand-lg navbar-light shadow-sm">
          <div className="container-fluid">
            <div className="ms-auto">
              <div className="dropdown">
                <button className="d-flex align-items-center text-white btntoggle" onClick={toggleDropdown} style={{ textDecoration: 'none', backgroundColor: 'rgb(0, 7, 61)', 'border': '1px' }}>
                  <img id="imgLoggedInUser1" src="http://dpsdubai.iycworld.com/dpsdubai/UserSpace/UserPhoto/noimage.png" className="user-image" alt="User Image" />
                  <span>{userName}</span>
                </button>
                {isDropdownOpen && (
                  <div className="dropdown-menu show" style={{ maxWidth: '1000px' }}>
                    <div className="user-header" style={{ background: 'rgb(0, 7, 61)', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                      <img id="imgLoggedInUser2" src="http://dpsdubai.iycworld.com/dpsdubai/UserSpace/UserPhoto/noimage.png"
                        className="user-image" alt="User Image" style={{ width: '90px', height: '90px', border: '1px solid rgb(0, 7, 61)' }} />
                      <p style={{ color: 'white', padding: '10px' }}>
                        <span>Portal Administrator DPS Dubai</span>
                        <br />
                        <span>Administrator</span>
                      </p>
                    </div>
                    <div className="nv">
                      <a href="#" style={{ color: '#000' }} data-toggle="modal" data-target="#mdl-ch-pwd">
                        <i className="fa fa-lock"></i> Change Password
                      </a>
                    </div>
                    <div className="nv">
                      <a href="#" style={{ color: '#000' }}>
                        <i className="fa fa-sign-out"></i> Logout
                      </a>
                    </div>
                    <div className="user-footer">
                      Last Login: <b>Mar 25 2025 2:00 PM</b>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        <div className="container-fluid py-4">
          <h2>Dashboard</h2>
          <div className="row">
            <div className="col-md-3 mb-4">
              <div className="card text-white bg-info">
                <div className="card-body">
                  <h5 className="card-title">Total Students</h5>
                  <p className="card-text display-4">1,245</p>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="card text-white bg-success">
                <div className="card-body">
                  <h5 className="card-title">Total Teachers</h5>
                  <p className="card-text display-4">78</p>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="card text-white bg-warning">
                <div className="card-body">
                  <h5 className="card-title">Total Courses</h5>
                  <p className="card-text display-4">32</p>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="card text-white bg-danger">
                <div className="card-body">
                  <h5 className="card-title">Upcoming Exams</h5>
                  <p className="card-text display-4">5</p>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  Recent Activities
                </div>
                <div className="card-body">
                  <ul>
                    <li>New student added: John Doe</li>
                    <li>Teacher schedule updated</li>
                    <li>New exam created: Math 101</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div >
    </div >
  );
}

export default Dashboard;
