import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css'; // Optional for custom styling

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">User List App</h2>
      <ul className="sidebar-menu">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/userlist">UserList</Link>
        </li>
        <li>
          <Link to="/post">Post</Link>
        </li>
        <li>
          <Link to="/profile">Profile</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
