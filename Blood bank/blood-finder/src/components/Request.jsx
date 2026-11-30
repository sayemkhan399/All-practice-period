import React, { useState } from "react";

const Request = () => {
  // Sample requests data - in a real app, this would come from props or API
  const requests = [
    {
      id: 1,
      bloodType: "O-",
      location: "Dhaka Medical College Hospital",
      contact: "01712345678",
      createdAt: { seconds: Math.floor(Date.now() / 1000) - 3600 }, // 1 hour ago
    },
    {
      id: 2,
      bloodType: "A+",
      location: "Chittagong Medical College",
      contact: "01987654321",
      createdAt: { seconds: Math.floor(Date.now() / 1000) - 7200 }, // 2 hours ago
    },
    {
      id: 3,
      bloodType: "B-",
      location: "Square Hospital, Dhaka",
      contact: "01555666777",
      createdAt: { seconds: Math.floor(Date.now() / 1000) - 1800 }, // 30 minutes ago
    },
  ];

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    bloodType: "A+",
    location: "",
    contact: "",
  });

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send data to an API
    console.log("New blood request:", formData);
    alert("Blood request submitted successfully!");
    setShowForm(false);
    setFormData({ bloodType: "A+", location: "", contact: "" });
  };
  return (
    <div className="mt-7 mx-7">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 ">
          Active Blood Requests
        </h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
        >
          {showForm ? "Cancel" : "Create Request"}
        </button>
      </div>

      {showForm && (
        <div className="bg-white/90 dark:bg-gray-800/90 p-4 sm:p-6 rounded-lg shadow-xl mb-6 max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-2xl font-bold mb-2 text-center text-gray-800 dark:text-gray-200">
              New Blood Request Form
            </h3>
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold">
                Required Blood Type
              </label>
              <select
                name="bloodType"
                value={formData.bloodType}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg bg-white mt-1 dark:bg-gray-700 dark:text-white dark:border-gray-600"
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
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold">
                Location (Hospital, Area)
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg mt-1 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                placeholder=" Dhaka Medical College Hospital"
              />
            </div>
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-semibold">
                Contact Info
              </label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg mt-1 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                placeholder=" 017..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
            >
              Submit Request
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {requests.length > 0 ? (
          requests.map((req) => (
            <div
              key={req.id}
              className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-xl border-l-4 border-red-500 dark:border-red-600"
            >
              <h3 className="font-extrabold text-2xl text-red-600 dark:text-red-400">
                Need: {req.bloodType}
              </h3>
              <p className="mt-2 text-gray-700 dark:text-gray-300">
                <strong>Location:</strong> {req.location}
              </p>
              <p className="mt-1 text-gray-700 dark:text-gray-300">
                <strong>Contact:</strong> {req.contact}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                Posted:{" "}
                {req.createdAt?.seconds
                  ? new Date(req.createdAt.seconds * 1000).toLocaleString()
                  : "N/A"}
              </p>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 dark:text-gray-400 text-lg mt-8">
            No active blood requests at the moment.
          </p>
        )}
      </div>
    </div>
  );
};

export default Request;

// function RequestView({ requests, onSubmit }) {

//     return (

//     );
// }
