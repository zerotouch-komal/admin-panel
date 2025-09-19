import React from "react";

const StaffForm = ({ handleSubmit, userData, handleChange }) => (
  <div className="bg-gray-100 p-6 rounded-lg">
    <h1 className="w-full text-start mb-2 p-3 text-gray-500 font-bold rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
      Add Staff
    </h1>
    <form
      className="w-full shadow-lg p-4 border rounded-lg bg-white"
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Name</label>
          <input
            type="text"
            name="name"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
            placeholder="Enter Name"
            value={userData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Phone</label>
          <input
            type="text"
            name="mobile"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
            placeholder="Enter Phone"
            value={userData.mobile}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Email</label>
          <input
            type="email"
            name="email"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
            placeholder="Enter Email"
            value={userData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
            placeholder="Atleast 8 Characters & One special character"
            value={userData.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            Address
          </label>
          <input
            type="text"
            name="address"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
            placeholder="Enter Address"
            value={userData.address}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">City</label>
          <input
            type="text"
            name="city"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
            placeholder="Enter City"
            value={userData.city}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">State</label>
          <input
            type="text"
            name="state"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
            placeholder="Enter State"
            value={userData.state}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      <button
        type="submit"
        className="w-full bg-green-800 text-white font-bold p-2 rounded-lg hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Submit
      </button>
    </form>
  </div>
);

export default StaffForm;
