import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
const BASE_URL = import.meta.env.VITE_BASE_URL;

const UploadCSV = () => {
  const [file, setFile] = useState();
  const [duplicateData, setDuplicateData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft" && currentPage > 1) {
        paginate(currentPage - 1);
      } else if (event.key === "ArrowRight" && currentPage < totalPages) {
        paginate(currentPage + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentPage]);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleFileUpload = async () => {
    if (!file) {
      alert("Please select a file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(`${BASE_URL}/set-retailers-data-using-csv`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.status === 207) {
        if (response.data.errors.length > 0) {
          toast.error("Cannot add duplicate data", {
            position: "bottom-right",
            autoClose: 5000,
          });
          setDuplicateData(response.data.errors || []);
        } else if (response.data.errors.length === 0) {
          toast.success("Data added successfully", {
            position: "bottom-right",
            autoClose: 5000,
          });
        }
      }
    } catch (error) {
      console.error("Error uploading file:", error);
      toast.error("File Upload failed", {
        position: "bottom-right",
        autoClose: 5000,
      });
    }
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = duplicateData.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(duplicateData.length / itemsPerPage);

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
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      } else if (currentPage > totalPages - halfMaxPagesToShow) {
        pageNumbers.push(1);
        pageNumbers.push("...");
        for (let i = totalPages - (maxPagesToShow - 2); i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        pageNumbers.push(1);
        pageNumbers.push("...");
        for (
          let i = currentPage - halfMaxPagesToShow + 1;
          i <= currentPage + halfMaxPagesToShow - 1;
          i++
        ) {
          pageNumbers.push(i);
        }
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      }
    }

    return pageNumbers.map((number, index) => {
      if (number === "...") {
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
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        UPLOAD RETAILERS
      </h2>
      <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:8 max-sm:mx-2 my-4 shadow-lg p-6">
        <div className="container px-4 py-6 rounded-xl overflow-hidden w-full flex justify-center">
          <div className="border rounded-xl shadow-lg p-6 lg:w-2/5 md:w-3/5 sm:w-4/5 w-full mx-auto mt-8 bg-white">
            <div className="mb-6 w-full">
              <label className="block text-gray-800 text-lg font-semibold mb-4">
                Upload CSV File
              </label>
              <div className="flex items-center justify-center w-full h-20 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-4 hover:bg-gray-100 transition-all relative">
                <input
                  type="file"
                  accept=".csv"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handleFileChange}
                  style={{ zIndex: 1 }}
                />
                <span className="text-gray-500 text-center">
                  Drag & drop or click to upload your file
                </span>
              </div>
            </div>
            <button
              className="w-full rounded-lg py-2 text-white bg-green-400 border border-green-500 hover:bg-green-500 transition-all font-semibold text-lg"
              onClick={handleFileUpload}
            >
              Upload File
            </button>
          </div>
        </div>

        {duplicateData.length > 0 && (
          <div className="container mx-auto mt-8 ">
            <h2 className="text-md text-red-500 font-medium mb-4 pl-3">
              {duplicateData[0].error || "Duplicate Data"}
            </h2>
            <table className="w-full border-collapse border border-gray-200 mb-8 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              <thead className="bg-gray-50">
                <tr className="bg-gray-100">
                  <th
                    scope="col"
                    className="px-6 py-3 border-b border-gray-200 text-center text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Name
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 border-b border-gray-200 text-center text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Mobile
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 border-b border-gray-200 text-center text-xs leading-4 font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Email
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {currentItems.map((error, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 text-center text-sm whitespace-no-wrap border-b border-gray-200">
                      {error.record.name}
                    </td>
                    <td className="px-6 py-4 text-center text-sm whitespace-no-wrap border-b border-gray-200">
                      {error.record.mobile}
                    </td>
                    <td className="px-6 py-4 text-center text-sm whitespace-no-wrap border-b border-gray-200">
                      {error.record.email}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6 mt-8">
              <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-700">
                    {duplicateData.length > 0 ? (
                      <>
                        Showing{" "}
                        <span className="font-medium">
                          {indexOfFirstItem + 1}
                        </span>{" "}
                        to{" "}
                        <span className="font-medium">
                          {Math.min(indexOfLastItem, duplicateData.length)}
                        </span>{" "}
                        of{" "}
                        <span className="font-medium">
                          {duplicateData.length}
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
                    className="isolate inline-flex -space-x-px rounded-md shadow-sm"
                    aria-label="Pagination"
                  >
                    <button
                      onClick={() => {
                        if (currentPage > 1 && duplicateData.length > 0) {
                          paginate(currentPage - 1);
                        }
                      }}
                      className={`relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 ${
                        currentPage === 1 || duplicateData.length === 0
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                    >
                      <span className="sr-only">Previous</span>
                      <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
                    </button>

                    {renderPageNumbers()}

                    <button
                      onClick={() => {
                        if (
                          currentPage < totalPages &&
                          duplicateData.length > 0
                        ) {
                          paginate(currentPage + 1);
                        }
                      }}
                      className={`relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 ${
                        currentPage >= totalPages || duplicateData.length === 0
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                    >
                      <span className="sr-only">Next</span>
                      <ChevronRightIcon
                        className="h-5 w-5"
                        aria-hidden="true"
                      />
                    </button>
                  </nav>
                </div>
                <div className="ml-4">
                  <input
                    type="number"
                    min="1"
                    max={totalPages}
                    placeholder="Go to page"
                    onKeyDown={handlePageInput}
                    className="border border-gray-300 rounded-md px-2 py-1"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadCSV;
