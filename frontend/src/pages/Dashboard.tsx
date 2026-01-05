import React, { useEffect, useState } from "react";
import api from "../services/api";
import { User } from "../types/auth";

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Backend ka /me route call karein
    api
      .get("/me")
      .then((res) => setUser(res.data.user))
      .catch(() => localStorage.removeItem("token"));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>
      {user ? (
        <div className="profile-card">
          <img
            src={user.avatar || "https://via.placeholder.com/100"}
            alt="Avatar"
            width="100"
          />
          <h3>Welcome, {user.fullName}</h3>
          <p>Email: {user.email}</p>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
          >
            Logout
          </button>
        </div>
      ) : (
        <p>Loading profile...</p>
      )}
    </div>
  );
};

export default Dashboard;
