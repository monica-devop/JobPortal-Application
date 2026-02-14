import { useContext, useState, useEffect } from "react";
import { UserContext } from "../context/UserContext";

function Profile() {
  const { user, setUser } = useContext(UserContext);

  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    description: "",
    skills: "",
    links: ""
  });

  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    setProfileData({
      name: user.name || "",
      email: user.email || "",
      description: user.description || "",
      skills: user.skills || "",
      links: user.links || ""
    });
  }, [user]);

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    setUser(profileData);
    setSavedMessage("Profile Saved Successfully");

    setTimeout(() => {
      setSavedMessage("");
    }, 2000);
  };

  return (
    <div className="container">
      <h2>Profile</h2>

      <input
        name="name"
        placeholder="Enter your full name"
        value={profileData.name}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Enter your email address"
        value={profileData.email}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Short professional description"
        value={profileData.description}
        onChange={handleChange}
      />

      <textarea
        name="skills"
        placeholder="Your skills (React, Node.js, Python)"
        value={profileData.skills}
        onChange={handleChange}
      />

      <input
        name="links"
        placeholder="LinkedIn / GitHub / Portfolio link"
        value={profileData.links}
        onChange={handleChange}
      />

      <button className="btn primary" onClick={handleSave}>
        Save Profile
      </button>

      {savedMessage && (
        <p style={{ color: "green", marginTop: "10px" }}>
          {savedMessage}
        </p>
      )}
    </div>
  );
}

export default Profile;
