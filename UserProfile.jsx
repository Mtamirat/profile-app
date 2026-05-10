import { useState } from "react";
import "./UserProfile.css";

function UserProfile() {
  const [userProfile, setUserProfile] = useState({
    name: "Michael",
    email: "michael@example.com",
    address: {
      street: "123 Main St",
      city: "Seattle",
      country: "USA",
    },
  });

  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  // Update nested address immutably
  const updateAddress = (newStreet, newCity, newCountry) => {
    setUserProfile((prevProfile) => ({
      ...prevProfile,
      address: {
        ...prevProfile.address,
        street: newStreet,
        city: newCity,
        country: newCountry,
      },
    }));
  };

  const handleUpdate = () => {
    updateAddress(street, city, country);

    setStreet("");
    setCity("");
    setCountry("");
  };

  return (
    <div className="container">
      <h1>User Profile</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter street"
          value={street}
          onChange={(e) => setStreet(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />

        <button onClick={handleUpdate}>Update Address</button>
      </div>

      <div className="profile-card">
        <h2>Current Profile</h2>

        <p>
          <strong>Name:</strong> {userProfile.name}
        </p>

        <p>
          <strong>Email:</strong> {userProfile.email}
        </p>

        <p>
          <strong>Street:</strong> {userProfile.address.street}
        </p>

        <p>
          <strong>City:</strong> {userProfile.address.city}
        </p>

        <p>
          <strong>Country:</strong> {userProfile.address.country}
        </p>
      </div>
    </div>
  );
}

export default UserProfile;