import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ApiDashboard.css";

function ApiDashboard() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Error loading data");
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">

      <h1 className="title">React API Dashboard</h1>

      {loading && <p className="loading">Loading data...</p>}
      {error && <p className="error">{error}</p>}

      <div className="card-grid">
        {users.map((user) => (
          <div className="card" key={user.id}>

            <div className="row">
              <span className="label">Name</span>
              <span className="value">{user.name}</span>
            </div>

            <div className="row">
              <span className="label">Email</span>
              <span className="value">{user.email}</span>
            </div>

            <div className="row">
              <span className="label">Phone</span>
              <span className="value">{user.phone}</span>
            </div>

            <div className="row">
              <span className="label">Company</span>
              <span className="value">{user.company.name}</span>
            </div>

            <div className="row">
              <span className="label">City</span>
              <span className="value">{user.address.city}</span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default ApiDashboard;