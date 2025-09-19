import React, { useState, useEffect } from "react";
import axios from "axios";
import Toggle from "react-toggle";
import "react-toggle/style.css";
import { Link } from "react-router-dom";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
const BASE_URL = import.meta.env.VITE_BASE_URL;

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;


  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/customers`);
        setCustomers(response.data);
      } catch (error) {
        console.error("Error fetching customers: ", error);
      }
    };
    fetchCustomers();
  }, []);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleToggleChange = async (customerId, currentState) => {
    try {
      await axios.patch(`${BASE_URL}/users/${customerId}`, {
        isActive: !currentState,
      });
      setCustomers((prevCustomers) =>
        prevCustomers.map((customer) =>
          customer.id === customerId
            ? { ...customer, isActive: !currentState }
            : customer
        )
      );
    } catch (error) {
      console.error("Error updating status: ", error);
    }
  };

  const filteredCustomers = customers.filter((customer) => {
    const nameMatch = customer.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const mobileMatch =
      customer.mobile && customer.mobile.toString().includes(searchTerm);
    return nameMatch || mobileMatch;
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredCustomers.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);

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
    <div className="container  mx-auto px-4 py-6 rounded-xl overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:justify-between mb-4">
        <h2 className="text-2xl font-semibold mb-4 sm:mb-0">
          Customer Details
        </h2>
        <div className="flex flex-col sm:flex-row">
          <input
            type="text"
            placeholder="Search by Name or Phone"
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
      <div className="scrollbar scrollbar-track-custom-color overflow-x-scroll shadow-lg shadow-slate-300 rounded-2xl mb-8">
        <table className="w-full border-collapse border border-gray-200 mb-8">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-6 py-3 border-b border-gray-200 text-center text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 border-b border-gray-200 text-center text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                Phone Number
              </th>
              <th className="px-6 py-3 border-b border-gray-200 text-center text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 border-b border-gray-200 text-center text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                Liked
              </th>
              <th className="px-6 py-3 border-b border-gray-200 text-center text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((customer, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-center whitespace-no-wrap border-b border-gray-200">
                  {customer.name}
                </td>
                <td className="px-6 py-4 text-center whitespace-no-wrap border-b border-gray-200">
                  {customer.mobile}
                </td>
                <td className="px-6 py-4 text-center whitespace-no-wrap border-b border-gray-200">
                  <div className="flex justify-center">
                    <Toggle
                      defaultChecked={customer.isActive}
                      icons={false}
                      onChange={() =>
                        handleToggleChange(customer.id, customer.isActive)
                      }
                    />
                  </div>
                </td>
                <td className="px-6 py-4 text-center whitespace-no-wrap border-b border-gray-200">
                  {customer.liked}
                </td>
                <td className="px-6 py-4 text-center whitespace-no-wrap border-b border-gray-200">
                  <div className="flex justify-center ">
                    <Link to={`/view-enquiry-history/${customer._id}`}>
                      <button
                        type="button"
                        className="bg-green-500 hover:bg-green-800 text-white text-sm font-medium py-1 px-2 rounded-md mr-1 whitespace-no-wrap sm:text-base sm:px-4"
                      >
                        View Enquiries
                      </button>
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <nav
          className="isolate inline-flex -space-x-px rounded-md shadow-lg shadow-slate-200"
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
              currentPage >= totalPages ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <span className="sr-only">Next</span>
            <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </nav>
      </div>
    </div>
  );
};

export default Customers;
