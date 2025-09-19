import React, { useState, useEffect } from "react";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const AvailableInAndEnquiries = ({ variantId }) => {
  const [variantEnquires, setVariantEnquiries] = useState([]);
  const [availableIn, setAvailableIn] = useState({});
  
  useEffect(() => {
    const fetchVariantEnquiries = async () => {
      try {
        const enquiryData = await axios.get(
          `${BASE_URL}/inquiries-by-variantId/${variantId}`
        );
        setVariantEnquiries(enquiryData);
      } catch (error) {
        console.error("Error Fetching Enquiries data: ", error);
      }
    };

    const fetchAvailableIn = async () => {
      try {
        const availableInData = await axios.get(
          `${BASE_URL}/available-in/${variantId}`
        );
        setAvailableIn(availableInData.data);
      } catch (error) {
        console.error("Error Fetching Enquiries data: ", error);
      }
    };

    fetchVariantEnquiries();
    fetchAvailableIn();
  }, [variantId]);

  // PAGINATION FOR AVAILABLE IN
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(availableIn.userData?.length / itemsPerPage);

  const currentData = availableIn.userData?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePreviousPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  };

  // PAGINATION FOR ENQUIRIES

  const [currentPage2, setCurrentPage2] = useState(1);
  const itemsPerPage2 = 10;

  const totalPages2 = Math.ceil(variantEnquires.data?.length / itemsPerPage);

  const currentData2 = variantEnquires.data?.slice(
    (currentPage2 - 1) * itemsPerPage2,
    currentPage2 * itemsPerPage2
  );

  const handlePreviousPage2 = () => {
    setCurrentPage2((prevPage) => Math.max(prevPage - 1, 1));
  };

  const handleNextPage2 = () => {
    setCurrentPage2((prevPage) => Math.min(prevPage + 1, totalPages2));
  };

  return (
    <>
      <div className="mt-8 bg-slate-100 p-6 rounded-lg shadow-md">
        <div className="bg-gray-100 rounded-lg">
          <h1 className="text-start mb-2 p-3 text-gray-500 font-semibold">
            Available In
          </h1>
          <div className="rounded-lg border p-2 shadow-lg bg-white  w-full overflow-y-auto">
            <table className="bg-white w-full">
              <thead>
                <tr className="border-b border-black ">
                  <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                    Shop Name
                  </th>
                  <th className="px-4 py-4  text-center text-sm font-semibold text-gray-800">
                    Price
                  </th>
                  <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                    Quantity
                  </th>
                  <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                    Enquired
                  </th>
                  <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                    manager
                  </th>
                  <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                    Shop Mobile Number
                  </th>
                </tr>
              </thead>
              <tbody>
                {availableIn.userData?.length > 0 ? (
                  availableIn.userData.map((shopdata) => (
                    <tr
                      key={shopdata._id}
                      className="border border-l-0 border-r-0 hover:bg-gray-100"
                    >
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                        {shopdata.user?.name || "N/A"}
                      </td>
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                        {shopdata?.price || "N/A"}
                      </td>
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                        {shopdata?.quantity || "N/A"}
                      </td>
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                        {shopdata?.enquired || "N/A"}
                      </td>
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                        {shopdata.user?.manager?.name || "N/A"}
                      </td>
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                        {shopdata.user?.mobile || "N/A"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-4 py-4 text-center text-gray-700  text-sm font-semibold"
                    >
                      No data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className="flex justify-end gap-2 items-center mt-4 border-t border-black p-2">
              <button
                className="px-4 py-2 bg-gray-200 cursor-pointer hover:bg-gray-300 rounded-full"
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <button
                className="px-4 py-2 bg-gray-200 cursor-pointer hover:bg-gray-300 rounded-full"
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8 bg-slate-100 p-6 rounded-lg shadow-md">
        <div className="bg-gray-100 rounded-lg">
          <h3 className="text-start mb-2 p-3 text-gray-500 font-semibold  ">
            Enquiries
          </h3>
          <div className="overflow-x-auto">
            <div className="rounded-lg border p-2 shadow-lg bg-white  w-full overflow-y-auto">
              <table className=" bg-white w-full  ">
                <thead>
                  <tr className="">
                    <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                      Customer Name
                    </th>
                    <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                      Customer Number
                    </th>
                    <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                      Shop Name
                    </th>
                    <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                      Shop Number
                    </th>
                    <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                      Product Name
                    </th>
                    <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {variantEnquires.data && variantEnquires.data.length > 0 ? (
                    variantEnquires.data.map((enquiry, index) => (
                      <tr
                        key={index}
                        className={
                          index % 2 === 0
                            ? "bg-gray-50 hover:bg-gray-200"
                            : "bg-white hover:bg-gray-200"
                        }
                      >
                        <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                          {enquiry.customer.customerName}
                        </td>
                        <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                          {enquiry.customer.customerNumber}
                        </td>
                        <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                          {enquiry.shop.shopName}
                        </td>
                        <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                          {enquiry.shop.shopNumber}
                        </td>
                        <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                          {enquiry.product.productName}
                        </td>
                        <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                          {new Date(enquiry.date).toLocaleString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center font-semibold"
                      >
                        No data available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              <div className="flex justify-end gap-2 items-center mt-4 border-t border-black p-2">
                <button
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-full"
                  onClick={handlePreviousPage2}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span>
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-full"
                  onClick={handleNextPage2}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AvailableInAndEnquiries;
