import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Main from './Main';
import Sidebar from './Sidebar';  // Import the Sidebar component
import Home from './Home';        // Import the Home component
import Post from './Post';        // Import the Post component
import Profile from './Profile';  // Import the Profile component
import UserList from './UserList';
import './Sidebar.css'

const Routing = () => {
  return (
    <BrowserRouter>
      
        <Sidebar /> {/* Sidebar with routing */}
        <Routes>
                    <Route path="/" element={<Main/>}>
                        <Route index element={<Home/>}/>
                        <Route path="userlist" element={<UserList/>}/>
                        <Route path="profile" element={<Profile/>}/>
                        <Route path="post" element={<Post/>}/>
                    </Route>
                </Routes>
      
    </BrowserRouter>
  );
};

export default Routing;