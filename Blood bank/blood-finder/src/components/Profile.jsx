import React, { useState, useEffect, useMemo } from "react";

const Profile = () => {
  // Sample profile data - in a real app, this would come from props or API
  const profile = useMemo(
    () => ({
      name: "John Doe",
      bloodType: "A+",
      isDonor: true,
      isActive: true,
      location: { lat: 23.8103, lng: 90.4125 },
      donationHistory: [
        { date: { seconds: Math.floor(Date.now() / 1000) - 86400 * 30 } }, // 30 days ago
        { date: { seconds: Math.floor(Date.now() / 1000) - 86400 * 90 } }, // 90 days ago
      ],
    }),
    []
  );

  // Sample map center - in a real app, this would come from a map component
  const mapCenter = { lat: 23.8103, lng: 90.4125 };

  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState(profile);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSetLocation = () =>
    setFormData((prev) => ({ ...prev, location: mapCenter }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send data to an API
    console.log("Profile updated:", formData);
    alert("Profile updated successfully!");
    setEditing(false);
  };
  return (
    <div className="bg-white/90  p-4 sm:p-6 rounded-lg shadow-xl max-w-2xl mx-auto text-gray-800  mt-7">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold">My Profile</h2>
        <button
          onClick={() => setEditing(!editing)}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300 text-sm sm:text-base"
        >
          {editing ? "Cancel" : "Edit"}
        </button>
      </div>

      {!editing ? (
        <div className="space-y-4">
          <p>
            <strong>Name:</strong> {profile.name}
          </p>
          <p>
            <strong>Blood Type:</strong>{" "}
            <span className="font-mono text-red-600 dark:text-red-400 font-bold">
              {profile.bloodType}
            </span>
          </p>
          <p>
            <strong>Registered as Donor:</strong>{" "}
            {profile.isDonor ? "Yes" : "No"}
          </p>
          <p>
            <strong>Availability:</strong>{" "}
            <span
              className={`font-semibold ${
                profile.isActive
                  ? "text-green-600 dark:text-green-400"
                  : "text-gray-500"
              }`}
            >
              {profile.isActive ? "Active & Available" : "Not Available"}
            </span>
          </p>
          <p>
            <strong>Location Set:</strong>{" "}
            {profile.location
              ? `Lat: ${profile.location.lat.toFixed(
                  4
                )}, Lng: ${profile.location.lng.toFixed(4)}`
              : "Not set"}
          </p>
          <h3 className="text-xl font-bold mt-6 border-t border-gray-200 bg-white pt-4">
            Donation History
          </h3>
          {profile.donationHistory && profile.donationHistory.length > 0 ? (
            <ul className="list-disc list-inside">
              {profile.donationHistory.map((item, index) => (
                <li key={index}>
                  {item.date
                    ? new Date(item.date.seconds * 1000).toLocaleDateString()
                    : "Date not recorded"}
                </li>
              ))}
            </ul>
          ) : (
            <p>No donation history recorded.</p>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg mt-1 bg-white "
            />
          </div>
          <div>
            <label className="block font-semibold">Blood Type</label>
            <select
              name="bloodType"
              value={formData.bloodType}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg bg-white mt-1 "
            >
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
              <option>O+</option>
              <option>O-</option>
            </select>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="isDonor"
                checked={formData.isDonor || false}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600 bg-gray-300 border-gray-400 rounded"
              />
              <span className="ml-2">Register as a Donor</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive || false}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-green-600 bg-gray-300 border-gray-400 rounded"
                disabled={!formData.isDonor}
              />
              <span className="ml-2">Active for Donation</span>
            </label>
          </div>
          <div>
            <label className="block font-semibold">Your Location</label>
            <div className="flex flex-col sm:flex-row items-stretch gap-2 mt-1">
              <input
                type="text"
                readOnly
                value={
                  formData.location
                    ? `Lat: ${formData.location.lat.toFixed(
                        4
                      )}, Lng: ${formData.location.lng.toFixed(4)}`
                    : "Location not set"
                }
                className="flex-grow p-2 border rounded-lg bg-gray-100 "
              />
              <button
                type="button"
                onClick={handleSetLocation}
                className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-3 rounded-lg"
              >
                Set from Map
              </button>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Go to the Map, find your location, then click "Set from Map".
            </p>
          </div>
          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
          >
            Save Changes
          </button>
        </form>
      )}
    </div>
  );
};

export default Profile;
