import React, { useState } from "react";
import { useLoaderData } from "react-router-dom";
import { FcCallback } from "react-icons/fc";
import { IoIosMailOpen } from "react-icons/io";
import { IoPersonCircleOutline } from "react-icons/io5";

const Doners = () => {
  const loadedDoners = useLoaderData();
  const [doners] = useState(loadedDoners);

  const [filter, setFilter] = useState("All");
  const bloodGroups = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  const filteredDoners = doners.filter((doner) =>
    filter === "All" ? true : doner.bloodType === filter
  );

  const DefaultImage ='https://i.ibb.co/k6wNwH18/default.jpg';

  return (
    <div data-theme="light" className="min-h-screen bg-white dark:bg-gray-900 p-4 sm:p-6">
      {/* Floating Animation */}
      <style>
        {`
          @keyframes floating {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          .animate-floating {
            animation: floating 3s ease-in-out infinite;
          }
        `}
      </style>

      {/* Title */}
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-white">
        Find a Donor
      </h2>

      {/* Filter Buttons */}
      <div className="mb-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
        <p className="text-center text-gray-600 dark:text-gray-300 font-semibold mb-3">
          Filter by Blood Group
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {bloodGroups.map((group) => (
            <button
              key={group}
              onClick={() => setFilter(group)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                filter === group
                  ? "bg-red-600 text-white shadow"
                  : "bg-white dark:bg-gray-700 text-red-600 border border-red-300 dark:border-gray-600 hover:bg-red-100 dark:hover:bg-gray-600"
              }`}
            >
              {group}
            </button>
          ))}
        </div>
      </div>

      {/* Donor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDoners.length > 0 ? (
          filteredDoners.map((doner) => (
            <div
              key={doner._id}
              className="relative bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 animate-floating transition-transform hover:scale-[1.02]"
            >
              {/* Status dot */}
              <div className="absolute top-4 right-4">
                <span
                  className={`inline-block w-3 h-3 rounded-full ${
                    doner.isActive ? "bg-green-500" : "bg-red-500"
                  }`}
                />
              </div>

              {/* Donor Image */}
              <img
                src={doner.image || DefaultImage}
                alt={doner.name}
                className="w-28 h-28 object-cover rounded-full mx-auto mb-4 border-4 border-blue-500 shadow-md"
              />

              {/* Name */}
              <h3 className="text-xl font-bold text-center text-gray-800 dark:text-white mb-2">
                {doner.name}
              </h3>

              {/* Blood Type */}
              <p className="text-center text-lg text-gray-600 dark:text-gray-300 mb-3">
                Blood Group:{" "}
                <span className="bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300 px-3 py-1 rounded-full font-semibold">
                  {doner.bloodType}
                </span>
              </p>

              {/* Contact Info */}
              <ul className="bg-gray-50 dark:bg-gray-700 rounded-lg divide-y divide-gray-200 dark:divide-gray-600 text-sm mb-4">
                <li className="px-4 py-3 flex justify-between items-center">
                  <span className="text-gray-700 dark:text-gray-300">{doner.mobile}</span>
                  <FcCallback className="text-xl" />
                </li>
                <li className="px-4 py-3 flex justify-between items-center">
                  <span className="text-gray-700 dark:text-gray-300">{doner.email}</span>
                  <IoIosMailOpen className="text-xl text-gray-600 dark:text-gray-300" />
                </li>
              </ul>

              {/* Availability */}
              <p
                className={`text-sm text-center font-medium mb-2 ${
                  doner.isActive
                    ? "text-green-600 dark:text-green-400"
                    : "text-gray-500 dark:text-gray-400"
                }`}
              >
                {doner.isActive ? "Available for Donation" : "Not Available"}
              </p>

              {/* Location */}
              {doner.location && (
                <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                  Location: Lat {doner.location.lat.toFixed(2)}, Lng {doner.location.lng.toFixed(2)}
                </p>
              )}
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 dark:text-gray-400 text-lg mt-8">
            No donors found for the selected blood group.
          </p>
        )}
      </div>
    </div>
  );
};

export default Doners;
