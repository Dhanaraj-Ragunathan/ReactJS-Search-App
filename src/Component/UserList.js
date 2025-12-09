import React, { useState } from "react";
import "./UserList.css";
// import JSON from './data.json'

const UserList = () => {

  // const [users] = useState(JSON)
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState(""); // State to store the search input

  // Fetch users from API
 // useEffect(() => {
    //api calling on page load
    fetch("https://jsonplaceholder.typicode.com/users", { method: "GET" })
      .then((res) => res.json())
      .then((data) => {
        // console.log(data)
        setUsers(data);
      })
      .catch((err) => {
        console.log(err);
      });
  //}, []); // Empty dependency array means this runs only once after the initial render

  // Filter users based on search query
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())

      // [user.name, user.username, user.email].some(field =>
      //   field.toLowerCase().includes(searchQuery.toLowerCase())
      // )
  );

  return (
    <div className="container">
      <div className="row">
       
          <div className="panel">
            <div className="panel-heading">
              <div className="row">
                <div className="col col-sm-3 col-xs-12">
                  <h1 className="title">
                    User List
                  </h1>
                </div>
                <div className="col-sm-9 col-xs-12 text-right">
                  <div className="btn_group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search by Name, Username, or Email"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)} // Update the search query
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="panel-body table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Name</th>
                    <th scope="col">Usernme</th>
                    <th scope="col">Email</th>
                    <th scope="col">Phone</th>
                    <th scope="col">Website</th>
                    <th scope="col">Company</th>
                    <th scope="col">Addrrrrress</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.username}</td>
                      <td>{user.email}</td>
                      <td>{user.phone}</td>
                      <td>{user.website}</td>
                      <td>{user.company.name}</td>
                      <td>
                        {user.address.street}, {user.address.suite}
                        <br />
                        {user.address.city} - {user.address.zipcode}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        
      </div>
    </div>
  );
};

export default UserList;
