import React, { useState, useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import { FaSort } from "react-icons/fa";
import axios from "axios";
import { useParams, useNavigate, Link } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_BASE_URL;

const EnquiryHistory = () => {
  const { userId } = useParams();
  const [enquiry, setEnquiry] = useState([]);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedToDate, setSelectedToDate] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const navigate = useNavigate();
  
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setSelectedDate(today);
    setSelectedToDate(today);
  }, []);

  useEffect(() => {
    const fetchEnquiry = async () => {
      try {
        let response;
        if (userId) {
          response = await axios.get(`${BASE_URL}/inquiries/${userId}`);
        } else {
          response = await axios.get(`${BASE_URL}/allinquiries`, {
            params: {
              startDate: selectedDate,
              endDate: selectedToDate,
            },
          });
        }
        setEnquiry(response.data);
      } catch (error) {
        console.error("Error Fetching data: ", error);
      }
    };
    fetchEnquiry();
  }, [userId, selectedDate, selectedToDate]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredEnquiriesList = Array.isArray(enquiry)
    ? enquiry.filter((enquiries) => {
        const shopNameMatch = enquiries.shop.shopName
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
        const customerNameMatch = enquiries.customer.customerName
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
        const productNameMatch = enquiries.product.productName
          .toLowerCase()
          .includes(searchTerm.toLowerCase());
        const shopNumberMatch =
          enquiries.shop.mobile &&
          enquiries.shop.mobile.toString().includes(searchTerm);
        const customerNumberMatch = enquiries.customer.customerNumber
          .toString()
          .includes(searchTerm.toLowerCase());

        return (
          shopNameMatch ||
          customerNameMatch ||
          productNameMatch ||
          shopNumberMatch ||
          customerNumberMatch
        );
      })
    : [];

  const handleSortOptionChange = (option) => {
    setSortOption(option);
    setCurrentPage(1);
    setShowSortDropdown(false);
  };

  const sortedEnquiriesList = [...filteredEnquiriesList].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    if (sortOption === "LatestEnquires") {
      return dateB - dateA;
    } else if (sortOption === "OldestToNewest") {
      return dateA - dateB;
    }
    return 0;
  });

  const toggleSortDropdown = () => {
    setShowSortDropdown(!showSortDropdown);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-US", { timeZone: "UTC" });
  };

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
    setSelectedYear(null);
    setSelectedMonth(null);
  };

  const handleToDateChange = (event) => {
    setSelectedToDate(event.target.value);
  };

  let filteredEnquiry = Array.isArray(enquiry) ? enquiry : [];

  if (selectedDate && selectedToDate) {
    filteredEnquiry = filteredEnquiry.filter((item) => {
      const itemDate = new Date(item.date);
      const startDate = new Date(selectedDate);
      const endDate = new Date(selectedToDate);
      return itemDate >= startDate && itemDate <= endDate;
    });
  }

  if (selectedYear) {
    filteredEnquiry = filteredEnquiry.filter((item) =>
      item.date.startsWith(selectedYear)
    );
  }

  if (selectedMonth) {
    const [year, month] = selectedMonth.split("-");
    filteredEnquiry = filteredEnquiry.filter((item) =>
      item.date.startsWith(`${year}-${month}`)
    );
  }

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedEnquiriesList.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const totalPages = Math.ceil(filteredEnquiriesList.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handlePageInput = (event) => {
    if (event.key === "Enter") {
      const pageNumber = Number(event.target.value);
      if (pageNumber >= 1 && pageNumber <= totalPages) {
        paginate(pageNumber);
      }
    }
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }

    const minVisiblePages = 5;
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

  const handleEnquiryDetail = (customerId, retailerId, productId) =>{
     navigate(`/enquiry-details`, { state: { customerId, retailerId, productId } });
  }

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        ENQUIRIES
      </h2>
      <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:8 max-sm:mx-2 my-4 shadow-lg p-6">
        <div className="flex flex-col lg:flex-row px-5">
          <div className="flex flex-col lg:flex-row items-center gap-2 lg:gap-2 w-full lg:w-auto">
            <h2 className="text-lg font-medium lg:w-36">Enquiry History</h2>
            <div className="relative">
              <button
                className="flex items-center gap-1 mr-4"
                onClick={toggleSortDropdown}
              >
                <FaSort className="text-2xl text-gray-600" />
                <span>Sort</span>
              </button>
              {showSortDropdown && (
                <div className="absolute bg-white shadow-md rounded-md mt-2 py-1 w-40 z-10 right-0 top-full">
                  <div
                    className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                    onClick={() => handleSortOptionChange("default")}
                  >
                    Default
                  </div>
                  <div
                    className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                    onClick={() => handleSortOptionChange("LatestEnquires")}
                  >
                    Newest to Oldest
                  </div>
                  <div
                    className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                    onClick={() => handleSortOptionChange("OldestToNewest")}
                  >
                    Oldest to Newest
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-4 mt-4 lg:mt-0 w-full">
            <div className="flex items-center w-full lg:w-auto">
              <label htmlFor="FromDatePicker" className="mr-2 font-semibold">
                From
              </label>
              <input
                type="date"
                id="FromDatePicker"
                max={new Date().toISOString().split("T")[0]}
                onChange={handleDateChange}
                value={selectedDate || ""}
                className="border border-gray-300 rounded p-2 h-10 focus:outline-none w-full"
              />
            </div>
            <div className="flex items-center mt-4 lg:mt-0 w-full lg:w-auto">
              <label htmlFor="ToDatePicker" className="mr-2 font-semibold">
                To
              </label>
              <input
                type="date"
                id="ToDatePicker"
                max={new Date().toISOString().split("T")[0]}
                onChange={handleToDateChange}
                value={selectedToDate || ""}
                className="border border-gray-300 rounded p-2 h-10 focus:outline-none w-full pr-1"
              />
            </div>
          </div>
          <div className="flex items-center mt-4 lg:mt-0 w-full lg:w-auto">
            <input
              type="text"
              placeholder="Search.."
              value={searchTerm}
              onChange={handleSearchChange}
              className="border border-gray-300 rounded-l-full px-3 py-2 focus:outline-none w-full lg:w-60"
            />
            <button
              onClick={() => {}}
              className="bg-gray-600 text-white rounded-r-full px-4 py-2 ml-1 focus:outline-none hover:bg-gray-400"
            >
              Search
            </button>
          </div>
        </div>

        <div className="bg-white shadow rounded mt-4 mb-10 overflow-x-auto mx-5">
          <table className="table-auto w-full h-full">
            <thead>
              <tr className="bg-gray-200">
                <th className="px-4 py-2 border-b-2 border-gray-300 text-center  text-sm font-semibold text-gray-700">
                  Date Time
                </th>
                <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                  Product Name
                </th>
                <th className="px-4 py-2 border-b-2 border-gray-300 text-center  text-sm font-semibold text-gray-700">
                  Shop Name
                </th>
                <th className="px-4 py-2 border-b-2 border-gray-300 text-center  text-sm font-semibold text-gray-700">
                  Shop Number
                </th>
                <th className="px-4 py-2 border-b-2 border-gray-300 text-center  text-sm font-semibold text-gray-700">
                  Customer Name
                </th>
                <th className="px-4 py-2 border-b-2 border-gray-300 text-center  text-sm font-semibold text-gray-700">
                  Customer Number
                </th>
                <th className="px-4 py-2 border-b-2 border-gray-300 text-center  text-sm font-semibold text-gray-700">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((enquiryItem) => (
                <tr
                  key={enquiryItem._id}
                  className="border border-l-0 border-r-0 hover:bg-gray-100"
                >
                  <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                    {formatDate(enquiryItem.date)}
                  </td>
                  <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                    {enquiryItem.product.productName}
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-700 hover:text-blue-700 text-center">
                    <Link to={`/view-enquiry-history/${enquiryItem.shop._id}`}>
                      <div className="relative group">
                        {enquiryItem.shop.shopName}
                        <span className="absolute left-2/3 transform -translate-x-2/3 -translate-y-0.1  w-max p-1 bg-gray-600 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity">
                          View Enquiries
                        </span>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                    {enquiryItem.shop.shopNumber}
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-700 hover:text-blue-700 text-center">
                    <Link
                      to={`/view-enquiry-history/${enquiryItem.customer._id}`}
                    >
                      <div className="relative group">
                        {enquiryItem.customer.customerName}
                        <span className="absolute left-2/3 transform -translate-x-2/3 -translate-y-0.1  w-max p-1 bg-gray-600 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity">
                          View Enquiries
                        </span>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-2 whitespace-wrap text-center">
                    {enquiryItem.customer.customerNumber}
                  </td>
                  <td className="px-4 py-2 whitespace-wrap text-center">
                    <button onClick={()=>handleEnquiryDetail(enquiryItem.customer._id, enquiryItem.shop._id, enquiryItem.product._id)} className="bg-green-600 p-2 text-white text-sm font-semibold rounded-full">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6 mt-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full">
            <div className="mb-2 sm:mb-0">
              <p className="text-sm text-gray-700">
                {filteredEnquiriesList.length > 0 ? (
                  <>
                    Showing{" "}
                    <span className="font-medium">{indexOfFirstItem + 1}</span>{" "}
                    to{" "}
                    <span className="font-medium">
                      {Math.min(indexOfLastItem, filteredEnquiriesList.length)}
                    </span>{" "}
                    of{" "}
                    <span className="font-medium">
                      {filteredEnquiriesList.length}
                    </span>{" "}
                    results
                  </>
                ) : (
                  <>No results found</>
                )}
              </p>
            </div>
            {totalPages > 1 && (
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => currentPage > 1 && paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`relative inline-flex items-center rounded-md px-3 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-offset-0 ${
                      currentPage === 1 ? "cursor-not-allowed opacity-50" : ""
                    }`}
                  >
                    <ChevronLeftIcon
                      className="h-5 w-5 text-gray-400"
                      aria-hidden="true"
                    />
                  </button>
                  <div className="flex flex-wrap justify-center gap-2">
                    {renderPageNumbers()}
                  </div>
                  <button
                    onClick={() =>
                      currentPage < totalPages && paginate(currentPage + 1)
                    }
                    disabled={currentPage === totalPages}
                    className={`relative inline-flex items-center rounded-md px-3 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-offset-0 ${
                      currentPage === totalPages
                        ? "cursor-not-allowed opacity-50"
                        : ""
                    }`}
                  >
                    <ChevronRightIcon
                      className="h-5 w-5 text-gray-400"
                      aria-hidden="true"
                    />
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-4 sm:mt-0">
                  <span className="text-sm">Go to page:</span>
                  <input
                    type="number"
                    min="1"
                    max={totalPages}
                    className="border p-2 rounded-md w-20 md:w-16 text-center md:text-left"
                    onKeyDown={handlePageInput}
                    placeholder="1"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnquiryHistory;
