import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../auth/AuthContext";
const BASE_URL = import.meta.env.VITE_BASE_URL;
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";

const Retailers = () => {
  const [retailers, setRetailers] = useState([]);
  const [filteredRetailers, setFilteredRetailers] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedToDate, setSelectedToDate] = useState(null);
  const [latestComment, setLatestComment] = useState("");
  const { userRole } = useContext(AuthContext);
  const [activeRetailer, setActiveRetailer] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [staff, setStaff] = useState([]);
  const [staffId, setStaffId] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [popupIndex, setPopupIndex] = useState(null);
  const [popupIndex2, setPopupIndex2] = useState(null);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [shopLogo, setShopLogo] = useState(null);

  const [activeButton, setActiveButton] = useState("picked");

  const handleButtonClick = (buttonName) => {
    setActiveButton(buttonName);
    switch (buttonName) {
      case "picked":
        getRetailersData(3, false, selectedDate, selectedToDate);
        break;
      case "active":
        getRetailersData(1, true, selectedDate, selectedToDate);
        break;
      case "notPicked":
        getRetailersData(2, false, selectedDate, selectedToDate);
        break;
      case "inactive":
        getRetailersData(0, false, selectedDate, selectedToDate);
        break;
      case "Not Answered":
        getRetailersData(4, false, selectedDate, selectedToDate);
        break;
      case "FollowUp":
        getRetailersData(5, false, selectedDate, selectedToDate);
        break;
      case "NotInterested":
        getRetailersData(6, false, selectedDate, selectedToDate);
        break;
      case "Completed":
        getRetailersData(7, false, selectedDate, selectedToDate);
        break;
    }
  };

  useEffect(() => {
    if (activeRetailer) {
      setName(activeRetailer.name || "");
      setMobile(activeRetailer.mobile || "");
      setEmail(activeRetailer.email || "");
      setComment(activeRetailer.comment || "No comment!");
      setAddress(activeRetailer.address || "");
      setCity(activeRetailer.city || "");
      setState(activeRetailer.state || "");
      setLatitude(activeRetailer.latitude || "");
      setLongitude(activeRetailer.longitude || "");
    }
  }, [activeRetailer]);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setSelectedDate(today);
    setSelectedToDate(today);
  }, []);

  useEffect(() => {
    const fetchStaff = async () => {
      try {
        const value = "active";
        const response = await axios.get(`${BASE_URL}/staff/${value}`);
        setStaff(response.data);
      } catch (error) {
        console.error("Error Fetching Product data: ", error);
      }
    };
    fetchStaff();
  }, []);

  useEffect(() => {
    getRetailersData(3, false, selectedDate, selectedToDate);
  }, [selectedDate, selectedToDate]);

  const getRetailersData = async (status, isActive, fromDate, toDate) => {
    try {
      const response = await axios.post(`${BASE_URL}/all-retailers`, {
        status,
        staffId,
        isActive,
        startdate: fromDate,
        enddate: toDate,
      });
      setRetailers(response.data);
    } catch (error) {
      console.error("Error fetching retailers data:", error);
    }
  };

  const togglePopup = (index) => {
    setPopupIndex(index === popupIndex ? null : index);
    if (index !== null) {
      setActiveRetailer(retailers[index]);
    }
  };

  const togglePopup2 = (index) => {
    setPopupIndex2(index === popupIndex2 ? null : index);
    if (index !== null) {
      setActiveRetailer(retailers[index]);
    }
  };

  const SetStatus = async (rId, StatusWantToSet) => {
    try {
      const response = await axios.post(`${BASE_URL}/update-retailers-status`, {
        rId,
        StatusWantToSet,
        latestComment,
      });

      setPopupIndex(null);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };

  const handleToDateChange = (event) => {
    setSelectedToDate(event.target.value);
  };

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setShopLogo(files[0]);
    } else {
      setActiveRetailer((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  const handleAddressUpdateSubmit = async () => {
    const updatedData = {
      name,
      mobile,
      email,
      comment,
      address,
      city,
      state,
      latitude,
      longitude,
      shopLogo,
    };

    try {
      const response = await axios.post(
        `${BASE_URL}/update-retailer-informations`,
        updatedData,

        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setPopupIndex2(null);
    } catch (error) {
      console.error("Error updating retailer:", error);
    }
  };
  useEffect(() => {
    const filtered = retailers.filter((retailer) =>
      retailer.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredRetailers(filtered);
  }, [retailers, searchTerm]);

  // PageInition Here
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredRetailers.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredRetailers.length / itemsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };
  const handlePageInput = (e) => {
    if (e.key === "Enter") {
      const page = Number(e.target.value);
      if (page >= 1 && page <= totalPages) {
        setCurrentPage(page);
      }
    }
  };
  // Render page numbers function
  const renderPageNumbers = () => {
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }

    const minVisiblePages = 7;
    let startPage, endPage;

    if (totalPages <= minVisiblePages) {
      startPage = 1;
      endPage = totalPages;
    } else {
      const leftOffset = Math.floor(minVisiblePages / 2);
      const rightOffset = minVisiblePages - leftOffset - 1;

      if (currentPage <= leftOffset) {
        startPage = 1;
        endPage = minVisiblePages;
      } else if (currentPage + rightOffset >= totalPages) {
        endPage = totalPages;
        startPage = totalPages - minVisiblePages + 1;
      } else {
        startPage = currentPage - leftOffset;
        endPage = currentPage + rightOffset;
      }
    }

    return pageNumbers.map((number) => {
      if (number >= startPage && number <= endPage) {
        return (
          <button
            key={number}
            onClick={() => paginate(number)}
            className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
              currentPage === number
                ? "bg-indigo-600 text-white z-10"
                : "text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
            }`}
          >
            {number}
          </button>
        );
      }
      return null;
    });
  };

  const handleInputChange = (e) => {
    setStaffId(e.target.value);
  };

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        RETAILERS
      </h2>
      <div className="bg-white rounded-lg mx-5 my-5 shadow-lg p-10">
        <div>
          <div className="mb-2 flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0 w-full md:w-auto">
              <div className="flex flex-col md:flex-row md:items-center md:space-x-2">
                <label htmlFor="FromDatePicker" className="font-semibold">
                  From
                </label>
                <input
                  type="date"
                  id="FromDatePicker"
                  max={new Date().toISOString().split("T")[0]}
                  onChange={handleDateChange}
                  value={selectedDate || ""}
                  className="border border-gray-300 rounded px-3 py-2 focus:outline-none  w-full md:w-auto"
                />
              </div>
              <div className="flex flex-col md:flex-row md:items-center md:space-x-2">
                <label htmlFor="ToDatePicker" className="font-semibold">
                  To
                </label>
                <input
                  type="date"
                  id="ToDatePicker"
                  max={new Date().toISOString().split("T")[0]}
                  onChange={handleToDateChange}
                  value={selectedToDate || ""}
                  className="border border-gray-300 rounded px-3 py-2 focus:outline-none w-full md:w-auto"
                />
              </div>
              {userRole == 0 && (
                <div>
                  <select
                    className="form-select outline-none border rounded p-2 w-full md:ml-2"
                    onChange={handleInputChange}
                    // value={selectedId}
                  >
                    <option value="All">All</option>
                    {staff.map((staffMember) => (
                      <option key={staffMember._id} value={staffMember._id}>
                        {staffMember.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
            <div className="flex w-full md:w-auto md:justify-end">
              <input
                type="text"
                placeholder="Search by name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border border-gray-300 rounded-l-full px-4 py-2 focus:outline-none w-full md:w-60"
              />
              <button className="bg-black text-white rounded-r-full px-4 py-2 focus:outline-none">
                Search
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-between  p-3 rounded border">
          <div className="flex flex-col md:flex-row gap-2 flex-wrap">
            <button
              type="button"
              className={`border ${
                activeButton === "picked"
                  ? "bg-cyan-700 text-white"
                  : "border-cyan-700 hover:bg-gray-100 text-black"
              } text-md font-semibold py-1 px-8 rounded`}
              onClick={() => {
                handleButtonClick("picked");
                // getRetailersData(3, false, selectedDate, selectedToDate);
              }}
            >
              Picked
            </button>

            <button
              type="button"
              className={`border ${
                activeButton === "active"
                  ? "bg-cyan-700 text-white"
                  : "border-cyan-700 hover:bg-gray-100 text-black"
              } text-md font-semibold py-1 px-8 rounded`}
              onClick={() => {
                handleButtonClick("active");
                // getRetailersData(1, true, selectedDate, selectedToDate);
              }}
            >
              Active
            </button>

            <>
              <button
                type="button"
                className={`border ${
                  activeButton === "Not Answered"
                    ? "bg-cyan-700 text-white"
                    : "border-cyan-700 hover:bg-gray-100 text-black"
                } text-md font-semibold py-1 px-8 rounded`}
                onClick={() => {
                  handleButtonClick("Not Answered");
                  // getRetailersData(4, false, selectedDate, selectedToDate);
                }}
              >
                Not Answered
              </button>
              <button
                type="button"
                className={`border ${
                  activeButton === "FollowUp"
                    ? "bg-cyan-700 text-white"
                    : "border-cyan-700 hover:bg-gray-100 text-black"
                } text-md font-semibold py-1 px-8 rounded`}
                onClick={() => {
                  handleButtonClick("FollowUp");
                  // getRetailersData(5, false, selectedDate, selectedToDate);
                }}
              >
                Follow Up
              </button>
              <button
                type="button"
                className={`border ${
                  activeButton === "NotInterested"
                    ? "bg-cyan-700 text-white"
                    : "border-cyan-700 hover:bg-gray-100 text-black"
                } text-md font-semibold py-1 px-8 rounded`}
                onClick={() => {
                  handleButtonClick("NotInterested");
                  // getRetailersData(6, false, selectedDate, selectedToDate);
                }}
              >
                Not Interested
              </button>
              <button
                type="button"
                className={`border ${
                  activeButton === "Completed"
                    ? "bg-cyan-700 text-white"
                    : "border-cyan-700 hover:bg-gray-100 text-black"
                } text-md font-semibold py-1 px-8 rounded`}
                onClick={() => {
                  handleButtonClick("Completed");
                  // getRetailersData(7, false, selectedDate, selectedToDate);
                }}
              >
                Completed
              </button>
            </>

            {userRole == 0 && (
              <>
                <button
                  type="button"
                  className={`border ${
                    activeButton === "notPicked"
                      ? "bg-cyan-700 text-white"
                      : "border-cyan-700 hover:bg-gray-100 text-black"
                  } text-md font-semibold py-1 px-8 rounded`}
                  onClick={() => {
                    handleButtonClick("notPicked");
                    // getRetailersData(2, false, selectedDate, selectedToDate);
                  }}
                >
                  Not Picked
                </button>
                <button
                  type="button"
                  className={`border ${
                    activeButton === "inactive"
                      ? "bg-cyan-700 text-white"
                      : "border-cyan-700 hover:bg-gray-100 text-black"
                  } text-md font-semibold py-1 px-8 rounded`}
                  onClick={() => {
                    handleButtonClick("inactive");
                    // getRetailersData(0, false, selectedDate, selectedToDate);
                  }}
                >
                  Inactive
                </button>
              </>
            )}
          </div>
        </div>
        <div className="mt-5 overflow-x-auto shadow rounded ">
          {currentItems.length > 0 ? (
            <table className="min-w-full bg-white">
              <thead className="bg-gray-800 text-white">
                <tr className="bg-gray-200">
                  <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                    Name
                  </th>
                  <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                    Mobile
                  </th>
                  <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                    Email
                  </th>
                  {userRole == 0 && (
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                      Staff
                    </th>
                  )}
                  <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((retailer, index) => (
                  <tr
                    className="border border-l-0 border-r-0 hover:bg-gray-100"
                    key={retailer._id}
                  >
                    <td className="px-4 py-4 text-center whitespace-wrap text-sm text-gray-700">
                      {retailer.name}
                    </td>
                    <td className="px-4 py-4 text-center whitespace-wrap text-sm text-gray-700">
                      {retailer.mobile}
                    </td>
                    <td className="px-4 py-4 text-center whitespace-wrap text-sm text-gray-700">
                      {retailer.email}
                    </td>
                    {userRole == 0 && (
                      <td className="px-4 py-4 text-center whitespace-wrap text-sm text-gray-700">
                        {retailer.manager
                          ? retailer.manager.name
                            ? retailer.manager.name
                            : "NA"
                          : "NA"}
                      </td>
                    )}
                    <td className="px-4 py-4 text-center whitespace-wrap text-sm text-gray-700 ">
                      {retailer.status !== 7 &&
                        retailer.status !== 1 &&
                        retailer.status !== 2 && (
                          <button
                            onClick={() => togglePopup(index)}
                            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center mr-2"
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
                            <span>Status</span>
                          </button>
                        )}
                      {(retailer.status == 7 || retailer.status == 1) && (
                        <button
                          onClick={() => togglePopup2(index)}
                          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded inline-flex items-center"
                        >
                          <svg
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="size-6"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z"
                            />
                          </svg>
                        </button>
                      )}
                      {popupIndex === index && (
                        <>
                          <div
                            className="fixed inset-0 bg-black opacity-50 z-40"
                            onClick={() => setPopupIndex(null)}
                          ></div>
                          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 sm:p-6 md:p-8">
                            <div className="relative flex flex-col md:flex-row gap-4 max-w-full w-full sm:w-3/4 md:w-2/3 lg:w-1/2 p-4 sm:p-6 md:p-8 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                              <div className="flex flex-col py-1 border rounded-lg w-full md:w-1/2">
                                <h3 className="bg-gray-400 text-white p-2 rounded mx-4 mt-2 font-semibold">
                                  Comment
                                </h3>
                                <div className="flex flex-col rounded-lg mx-4 mt-2 pb-2">
                                  <h5 className="text-start font-semibold p-2">
                                    Previous Comment
                                  </h5>
                                  <div className="border flex p-2 border-gray-600 h-20 rounded-lg bg-white">
                                    <h4 className="text-md">
                                      {retailer.comment === ""
                                        ? "No Comment"
                                        : retailer.comment}
                                    </h4>
                                  </div>
                                  <h5 className="text-start font-semibold p-2">
                                    Add Latest Comment
                                  </h5>
                                  <input
                                    type="text"
                                    onChange={(e) =>
                                      setLatestComment(e.target.value)
                                    }
                                    value={latestComment}
                                    className="border rounded-lg border-gray-300 p-2 focus:outline-none w-full"
                                  />
                                </div>
                              </div>
                              <div
                                className="py-1 bg-gray-200 rounded-lg w-full md:w-1/2"
                                role="menu"
                                aria-orientation="vertical"
                                aria-labelledby="options-menu"
                              >
                                <h3 className="bg-green-800 text-white p-2 rounded mx-4 mt-2 font-semibold">
                                  Status
                                </h3>
                                <button
                                  className="block py-2 px-8 w-full text-sm text-gray-700 hover:bg-gray-100"
                                  role="menuitem"
                                  onClick={() => SetStatus(retailer.rId, 4)}
                                >
                                  Not Answered
                                </button>
                                <button
                                  className="block py-2 px-8 w-full text-sm text-gray-700 hover:bg-gray-100"
                                  role="menuitem"
                                  onClick={() => SetStatus(retailer.rId, 5)}
                                >
                                  Follow Up
                                </button>
                                <button
                                  className="block py-2 px-8 w-full text-sm text-gray-700 hover:bg-gray-100"
                                  role="menuitem"
                                  onClick={() => SetStatus(retailer.rId, 6)}
                                >
                                  Not Interested
                                </button>
                                <button
                                  className="block py-2 px-8 w-full text-sm text-gray-700 hover:bg-gray-100"
                                  role="menuitem"
                                  onClick={() => SetStatus(retailer.rId, 7)}
                                >
                                  Completed
                                </button>
                              </div>
                              <button
                                className="absolute top-4 right-4 text-black bg-gray-200 hover:bg-gray-100 rounded-full p-2"
                                onClick={() => setPopupIndex(null)}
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
                          </div>
                        </>
                      )}
                      {popupIndex2 !== null && ( 
                        <>
                          <div
                            className="fixed inset-0 bg-black opacity-10 z-40"
                            onClick={() => setPopupIndex2(null)}
                          ></div>
                          <div className="fixed z-50 inset-0 overflow-y-auto">
                            <div className="flex items-center justify-center min-h-screen px-4 text-center">
                              <div className="fixed inset-0 transition-opacity"></div>
                              <span className="hidden sm:inline-block sm:align-middle sm:h-screen"></span>
                              &#8203;
                              <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden  transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                                <div className="bg-white p-6">
                                  <h3 className="text-lg leading-6 font-medium text-gray-900">
                                    Edit Retailer
                                  </h3>
                                  <div className="mt-2">
                                    {retailer.status == 1 ||
                                    retailer.status == 7 ? (
                                      <>
                                        {((userRole == 1 &&
                                          retailer.status == 7) ||
                                          userRole == 0) && (
                                          <>
                                            <input
                                              type="text"
                                              name="name"
                                              value={name}
                                              onChange={handleChange}
                                              placeholder="Name"
                                              className="w-full p-2 border border-gray-300 rounded mt-2"
                                            />
                                            <input
                                              type="text"
                                              name="mobile"
                                              value={mobile}
                                              onChange={handleChange}
                                              placeholder="Mobile"
                                              className="w-full p-2 border border-gray-300 rounded mt-2"
                                              readOnly
                                            />
                                            <input
                                              type="text"
                                              name="email"
                                              value={email}
                                              onChange={handleChange}
                                              placeholder="Email"
                                              className="w-full p-2 border border-gray-300 rounded mt-2"
                                            />
                                            <input
                                              type="text"
                                              name="address"
                                              value={address}
                                              onChange={handleChange}
                                              placeholder="Address"
                                              className="w-full p-2 border border-gray-300 rounded mt-2"
                                            />
                                            <input
                                              type="text"
                                              name="city"
                                              value={city}
                                              onChange={handleChange}
                                              placeholder="City"
                                              className="w-full p-2 border border-gray-300 rounded mt-2"
                                            />
                                            <input
                                              type="text"
                                              name="state"
                                              value={state}
                                              onChange={handleChange}
                                              placeholder="State"
                                              className="w-full p-2 border border-gray-300 rounded mt-2"
                                            />
                                          </>
                                        )}
                                        <div className="flex gap-2">
                                          <input
                                            type="text"
                                            name="latitude"
                                            value={latitude}
                                            onChange={handleChange}
                                            placeholder="Latitude"
                                            className="w-full p-2 border border-gray-300 rounded mt-2"
                                          />
                                          <input
                                            type="text"
                                            name="longitude"
                                            value={longitude}
                                            onChange={handleChange}
                                            placeholder="Longitude"
                                            className="w-full p-2 border border-gray-300 rounded mt-2"
                                          />
                                        </div>
                                        <input
                                          type="file"
                                          name="shopLogo"
                                          onChange={handleChange}
                                          className="w-full p-2 border border-gray-300 rounded mt-2"
                                        />
                                      </>
                                    ) : (
                                      <div>
                                        <h2>Not available</h2>
                                      </div>
                                    )}
                                  </div>
                                  <div className="mt-4">
                                    <button
                                      type="button"
                                      className="inline-flex justify-center w-full rounded-md border border-transparent px-4 py-2 bg-indigo-600 text-base font-medium text-white shadow-sm hover:bg-indigo-700"
                                      onClick={handleAddressUpdateSubmit}
                                    >
                                      Save
                                    </button>
                                    <button
                                      type="button"
                                      className="inline-flex justify-center w-full rounded-md border border-transparent px-4 py-2 bg-gray-300 text-base font-medium text-black shadow-sm hover:bg-gray-400 mt-2"
                                      onClick={() => setPopupIndex2(null)}
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-center text-gray-500 pb-8 pt-8">
              No retailers found
            </p>
          )}
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-center mt-4 gap-2">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                currentPage === 1
                  ? "text-gray-500"
                  : "text-gray-900 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
              }`}
            >
              <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            {renderPageNumbers()}
            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                currentPage === totalPages
                  ? "text-gray-500"
                  : "text-gray-900 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
              }`}
            >
              <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <div>
              <input
                type="number"
                min="1"
                max={totalPages}
                value={currentPage}
                onChange={(e) => setCurrentPage(Number(e.target.value))}
                onKeyDown={handlePageInput}
                className="w-14 text-center border border-gray-300 rounded-md"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Retailers;
