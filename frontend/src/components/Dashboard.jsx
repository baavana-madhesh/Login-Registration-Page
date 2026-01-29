import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

function Dashboard({ setIsLoggedIn }) {
  const [isEdit, setIsEdit] = useState(true);

  const [details, setDetails] = useState({
    firstName: "",
    lastName: "",
    collegeName: "",
    branch: "",
    yearOfStudy: "",
    phoneNumber: "",
    address: "",
    gender: "",
  });

  const handleChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(`${API}/profile`, details, {
        headers: {
          Authorization: token,
        },
      });

      alert("Profile saved successfully");
      setIsEdit(false);
    } catch (err) {
      console.error("Profile save error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Profile save failed");
    }
  };

  // ✅ ONLY NEW FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <div>
      <center>
        <h2>Complete your profile!</h2>
      </center>

      <div
        className="card auth-card shadow text-center p-4"
        style={{ width: "400px", margin: "20px auto" }}
      >
        <input name="firstName" value={details.firstName} onChange={handleChange} disabled={!isEdit} placeholder="First Name" className="mb-2 form-control" />
        <input name="lastName" value={details.lastName} onChange={handleChange} disabled={!isEdit} placeholder="Last Name" className="mb-2 form-control" />
        <input name="collegeName" value={details.collegeName} onChange={handleChange} disabled={!isEdit} placeholder="College Name" className="mb-2 form-control" />
        <input name="branch" value={details.branch} onChange={handleChange} disabled={!isEdit} placeholder="Branch" className="mb-2 form-control" />
        <input name="yearOfStudy" value={details.yearOfStudy} onChange={handleChange} disabled={!isEdit} placeholder="Year of Study" className="mb-2 form-control" />
        <input name="phoneNumber" value={details.phoneNumber} onChange={handleChange} disabled={!isEdit} placeholder="Phone Number" className="mb-2 form-control" />
        <input name="address" value={details.address} onChange={handleChange} disabled={!isEdit} placeholder="Address" className="mb-2 form-control" />
        <input name="gender" value={details.gender} onChange={handleChange} disabled={!isEdit} placeholder="Gender" className="mb-3 form-control" />

        <button className="btn btn-danger w-100 mb-2" onClick={handleLogout}>
          Logout
        </button>

        {isEdit ? (
          <button className="btn btn-primary w-100" onClick={handleSubmit}>
            Save Profile
          </button>
        ) : (
          <button className="btn btn-warning w-100" onClick={() => setIsEdit(true)}>
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
