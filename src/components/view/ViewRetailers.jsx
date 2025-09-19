import React, { useState, useEffect } from "react";
import axios from "axios";
import Toggle from "react-toggle";
import "react-toggle/style.css";
import { Link } from "react-router-dom";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import { MdFileDownloadDone } from "react-icons/md";
const BASE_URL = import.meta.env.VITE_BASE_URL;

const Retailer = () => {
  const [retailers, setRetailers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchRetailers = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/retailers`);
        setRetailers(response.data?.existingData);
        setCurrentDate(response.data?.currentDate);
      } catch (error) {
        console.error("Error fetching retailers: ", error);
      }
    };
    fetchRetailers();
  }, []);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleToggleChange = async (userId, isChecked) => {
    try {
      await axios.post(
        `${BASE_URL}/set-customer-retailer-isActive/${userId}`,
        {
          isChecked: isChecked,
          type: "retailer",
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

    } catch (error) {
      console.error("Error in request:", error);
    }
  };

  const filteredRetailers = retailers.filter((retailer) => {
    const nameMatch =
      retailer.retailer && retailer.retailer.name
        ? retailer.retailer.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
        : false;
    const mobileMatch =
      retailer.retailer && retailer.retailer.mobile
        ? retailer.retailer.mobile.toString().includes(searchTerm)
        : false;
    return nameMatch || mobileMatch;
  });

  // Pagination calculations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredRetailers.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredRetailers.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 7;
    const halfMaxPagesToShow = Math.floor(maxPagesToShow / 2);

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= halfMaxPagesToShow) {
        for (let i = 1; i <= maxPagesToShow - 1; i++) {
          pageNumbers.push(i);
        }

        pageNumbers.push(totalPages);
      } else if (currentPage > totalPages - halfMaxPagesToShow) {
        pageNumbers.push(1);

        for (let i = totalPages - (maxPagesToShow - 2); i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        pageNumbers.push(1);

        for (
          let i = currentPage - halfMaxPagesToShow + 1;
          i <= currentPage + halfMaxPagesToShow - 1;
          i++
        ) {
          pageNumbers.push(i);
        }

        pageNumbers.push(totalPages);
      }
    }

    return pageNumbers.map((number, index) => {
      if (number === "") {
        return (
          <span key={index} className="px-4 py-2 text-sm text-gray-500">
            {number}
          </span>
        );
      } else {
        return (
          <button
            key={index}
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
    });
  };

  return (
    <div className="container mx-auto px-4 py-6 rounded-xl overflow-hidden ">
      <div className="flex flex-col sm:flex-row sm:justify-between mb-4">
        <h2 className="text-2xl font-semibold mb-4 sm:mb-0">
          Retailer Details
        </h2>
        <div className="flex flex-col sm:flex-row">
          <input
            type="text"
            placeholder="Search by Shop Name or Phone"
            value={searchTerm}
            onChange={handleSearchChange}
            className="border border-gray-300 rounded md:rounded-l-full px-3 py-2 focus:outline-none mb-2 sm:mb-0 sm:mr-1 sm:w-64"
          />
          <button
            onClick={() => {}}
            className="bg-slate-600 text-white rounded md:rounded-r-full px-4 py-2 focus:outline-none hover:bg-slate-400"
          >
            Search
          </button>
        </div>
      </div>

      <div className="scrollbar scrollbar-track-custom-color overflow-x-scroll shadow-lg shadow-slate-300 rounded-lg">
        <table className="w-full border-collapse border border-gray-200 mb-8 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                Shop
              </th>
              <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                Phone Number
              </th>
              <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                Email
              </th>
              <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                City
              </th>
              <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                State
              </th>
              <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                Status
              </th>
              <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                Subscription Status
              </th>
              <th className="px-4 py-2 border-b-2 border-gray-300 text-center text-sm font-semibold text-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((retailer, index) => (
              <tr key={index} className="hover:bg-gray-50 border-b">
                <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center ">
                  {retailer.retailer.name}
                </td>
                <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                  {retailer.retailer.mobile}
                </td>
                <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                  {retailer.retailer.email}
                </td>
                <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                  {retailer.city}
                </td>
                <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                  {retailer.state}
                </td>
                <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                  <div className="flex justify-center">
                    <Toggle
                      defaultChecked={retailer.retailer.isActive}
                      icons={false}
                      onChange={(event) =>
                        handleToggleChange(
                          retailer.retailer._id,
                          event.target.checked
                        )
                      }
                    />
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                  <span
                    className={`rounded-md p-1 px-2 text-sm font-medium ${
                      retailer.retailer?.subscriptionExpiryDate
                        ? new Date(retailer.retailer.subscriptionExpiryDate) <
                          new Date()
                          ? "text-yellow-600 bg-yellow-200"
                          : "text-green-600 bg-green-100"
                        : "text-red-600 bg-red-100"
                    }`}
                  >
                    {retailer.retailer?.subscriptionExpiryDate
                      ? new Date(retailer.retailer.subscriptionExpiryDate) <
                        new Date(currentDate)
                        ? "Expired"
                        : "Subscribed"
                      : "Unsubscribed"}
                  </span>
                </td>

                <td className="px-6 py-4 text-center whitespace-no-wrap border-b border-gray-200">
                  <div className="flex">
                    <Link to={`/view-enquiry-history/${retailer.retailer._id}`}>
                      <button
                        type="button"
                        className="bg-green-500 hover:bg-green-800 text-white text-sm font-medium py-1 px-2 rounded-md mr-1"
                      >
                        Enquiries
                      </button>
                    </Link>
                    <Link
                      to={`/view-retailer-products/${retailer.retailer._id}`}
                    >
                      <button
                        type="button"
                        className="bg-blue-500 hover:bg-blue-800 text-white text-sm font-medium py-1 px-2 rounded-md ml-1"
                      >
                        Products
                      </button>
                    </Link>
                    <Link to={`/offer/${retailer.retailer._id}`}>
                      <button
                        type="button"
                        className="bg-purple-500 hover:bg-purple-800 text-white text-sm font-medium py-1 px-2 rounded-md ml-3"
                      >
                        Offer
                      </button>
                    </Link>
                    <Link to={`/retailer-subscription-details/${retailer.retailer._id}`}>
                      <button
                        type="button"
                        className="bg-yellow-600 hover:bg-yellow-800 text-white text-sm font-medium py-1 px-2 rounded-md ml-3"
                      >
                        Details
                      </button>
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6 mt-8">
        <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-700">
              {filteredRetailers.length > 0 ? (
                <>
                  Showing{" "}
                  <span className="font-medium">{indexOfFirstItem + 1}</span> to{" "}
                  <span className="font-medium">
                    {Math.min(indexOfLastItem, filteredRetailers.length)}
                  </span>{" "}
                  of{" "}
                  <span className="font-medium">
                    {filteredRetailers.length}
                  </span>{" "}
                  results
                </>
              ) : (
                <>No results found</>
              )}
            </p>
          </div>
          <div>
            <nav
              className="isolate inline-flex -space-x-px rounded-md shadow-lg"
              aria-label="Pagination"
            >
              <button
                onClick={() => {
                  if (currentPage > 1) {
                    paginate(currentPage - 1);
                  }
                }}
                className={`relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 ${
                  currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                <span className="sr-only">Previous</span>
                <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
              </button>

              {renderPageNumbers()}

              <button
                onClick={() => {
                  if (currentPage < totalPages) {
                    paginate(currentPage + 1);
                  }
                }}
                className={`relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 ${
                  currentPage >= totalPages
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
              >
                <span className="sr-only">Next</span>
                <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Retailer;
