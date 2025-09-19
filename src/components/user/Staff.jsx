import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import Toggle from "react-toggle";
import StaffForm from "./AddStaffComponent";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const Staff = () => {
  const [staff, setStaff] = useState([]);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [selectedStaffId, setSelectedStaffId] = useState(null);
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    state: "",
    city: "",
    address: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [staffUpdatePopup, setStaffUpdatePopup] = useState(false);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchStaffData = async () => {
      const value = "allStaff";
      try {
        const response = await axios.get(`${BASE_URL}/staff/${value}`);
        setStaff(response.data);
      } catch (error) {
        console.error("Error Fetching Staff data: ", error);
      }
    };
    fetchStaffData();
  }, []);

  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setSelectedStaff((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleUpdateSubmit = async (e) => {
    const { _id } = e.target;
    e.preventDefault();
    try {
      const response = await axios.post(
        `${BASE_URL}/update-staff/${selectedStaffId}`,
        selectedStaff,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status !== 200) {
        throw new Error("Failed to update data");
      }

      toast.success("User updated successfully!", {
        position: "bottom-right",
        autoClose: 5000,
      });

      const value = "allStaff";
      const updatedResponse = await axios.get(`${BASE_URL}/staff/${value}`);
      setStaff(updatedResponse.data);
      setStaffUpdatePopup(false);
    } catch (error) {
      console.error("Error:", error.message);
      toast.error("Failed to update user", {
        position: "bottom-right",
        autoClose: 5000,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${BASE_URL}/register-staff`,
        userData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      
      if (response.status !== 200) {
        throw new Error("Failed to submit data");
      }

      toast.success("User added successfully!", {
        position: "bottom-right",
        autoClose: 5000,
      });

      setUserData({
        name: "",
        email: "",
        password: "",
        mobile: "",
        state: "",
        address: "",
        city: "",
      });

      const value = "allStaff";
      const updatedResponse = await axios.get(`${BASE_URL}/staff/${value}`);
      setStaff(updatedResponse.data);
    } catch (error) {
      console.error("Error:", error.message);
      toast.error("Failed to add user", {
        position: "bottom-right",
        autoClose: 5000,
      });
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    };
    return new Intl.DateTimeFormat("en-US", options).format(date);
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = staff.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(staff.length / itemsPerPage);

  const handleStaffIsActive = (isActive, staffId) => {
    const setStaffIsActive = async () => {
      try {
        const response = await axios.post(
          `${BASE_URL}/set-staff-isActive/${staffId}`,
          { isActive: isActive },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
      } catch (error) {
        console.error("Error submitting data:", error);
      }
    };
    setStaffIsActive();
  };

  const handleStaffUpdatePopup = (staff) => {
    setSelectedStaffId(staff._id);
    setSelectedStaff(staff);
    setStaffUpdatePopup(!staffUpdatePopup);
  };

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">STAFF</h2>
      <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:8 max-sm:mx-2 my-4 shadow-lg p-6">
        <div className="flex flex-col w-full p-4 gap-4">
          <StaffForm
            handleSubmit={handleSubmit}
            userData={userData}
            handleChange={handleChange}
          />
          <div className="bg-gray-100 p-6 rounded-lg">
            <h1 className="w-full text-start mb-2 p-3 text-gray-500 font-bold  rounded-lg  focus:outline-none focus:ring-2 focus:ring-blue-500">
              All Staff
            </h1>
            <div className="rounded-lg border p-2 shadow-lg bg-white  w-full overflow-y-auto">
              <table className="bg-white w-full ">
                <thead>
                  <tr>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-800">
                      Name
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-800">
                      Mobile
                    </th>

                    <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-800">
                      Email
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-800">
                      Joined Date
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-800">
                      Address
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-800">
                      City
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-800">
                      State
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-800">
                      Status
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-800">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems.map((staffdata) => (
                    <tr
                      key={staffdata._id}
                      className="border border-l-0 border-r-0 hover:bg-gray-100"
                    >
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                        {staffdata.name || "N/A"}
                      </td>
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                        {staffdata.mobile || "N/A"}
                      </td>

                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                        {staffdata.email || "N/A"}
                      </td>
                      <td className="px-4 py-2 whitespace-wrap text-center">
                        {staffdata.date ? formatDate(staffdata.date) : "N/A"}
                      </td>
                      <td className="px-4 py-2 whitespace-wrap text-center">
                        {staffdata.address || "N/A"}
                      </td>
                      <td className="px-4 py-2 whitespace-wrap text-center">
                        {staffdata.city || "N/A"}
                      </td>
                      <td className="px-4 py-2 whitespace-wrap text-center">
                        {staffdata.state || "N/A"}
                      </td>
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                        <h4 className="">
                          <Toggle
                            defaultChecked={staffdata.isActive}
                            icons={false}
                            onChange={(event) =>
                              handleStaffIsActive(
                                event.target.checked,
                                staffdata._id
                              )
                            }
                          />
                        </h4>
                      </td>
                      <td className="px-6 py-4 text-center whitespace-no-wrap border-b border-gray-200">
                        <div className="flex justify-center ">
                          <button
                            type="button"
                            className="bg-gray-500 rounded-full hover:bg-green-800 text-white text-sm font-medium py-2 px-2  mr-1 whitespace-no-wrap sm:text-base sm:px-2"
                            onClick={() => handleStaffUpdatePopup(staffdata)}
                          >
                            <svg
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth="1.5"
                              stroke="currentColor"
                              className="size-6"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        {staffUpdatePopup && selectedStaff && (
          <>
            <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex justify-center items-center z-50">
              <div className="bg-white w-3/6 p-6 rounded-lg">
                <div className="flex items-center justify-between font-semibold text-center rounded-md w-full p-2 bg-gray-300">
                  <h1>Update Staff Details</h1>
                  <button
                    onClick={() => setStaffUpdatePopup(false)}
                    className="hover:bg-gray-500 text-black bg-white font-bold py-1 px-1 rounded-3xl"
                  >
                    <svg
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18 18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
                <form onSubmit={handleUpdateSubmit}>
                  <div className="grid grid-cols-2 gap-4 mt-4 p-3">
                    <div className="mb-4">
                      <label className="block text-gray-700 font-medium mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                        value={selectedStaff.name}
                        onChange={handleUpdateChange}
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-700 font-medium mb-2">
                        Phone
                      </label>
                      <input
                        type="text"
                        name="mobile"
                        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                        value={selectedStaff.mobile}
                        onChange={handleUpdateChange}
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-700 font-medium mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                        value={selectedStaff.email}
                        onChange={handleUpdateChange}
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
                        value={selectedStaff.address}
                        onChange={handleUpdateChange}
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-700 font-medium mb-2">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                        value={selectedStaff.city}
                        onChange={handleUpdateChange}
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-gray-700 font-medium mb-2">
                        State
                      </label>
                      <input
                        type="text"
                        name="state"
                        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                        value={selectedStaff.state}
                        onChange={handleUpdateChange}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="font-semibold text-left rounded-md w-full p-2 bg-gray-300 hover:text-white hover:bg-green-400"
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default Staff;
