import React, { useState, useEffect } from "react";
import { fetchShopLogoPendingRequests } from "../../../utilities/Utilities";
const BASE_URL = import.meta.env.VITE_BASE_URL;
import axios from "axios";

const PendingShopLogos = () => {
  const [shopLogoPendingRequests, setShopLogoPendingRequests] = useState([]);
  const [popup, setPopup] = useState(false);
  const [selectedLogoData, setSelectedLogoData] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const logoRequestsResponse = await fetchShopLogoPendingRequests();
        setShopLogoPendingRequests(logoRequestsResponse);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };

    loadData();
  }, []);

  const handleViewLogo = (element) => {
    setSelectedLogoData(element);

    setPopup(true);
  };

  const handleClosePopup = () => {
    setPopup(false);
    setSelectedLogoData(null);
  };

  const handleShopLogoStatus = (logoStatus, id) => {
    console.log("logoStatus, id", logoStatus, id);

    const shopLogoStatus = async () => {
      try {
        const response = await axios.post(
          `${BASE_URL}/set-shoplogo-status/${id}`,
          { logoStatus: logoStatus },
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
    shopLogoStatus();
  };

  return (
    <div className="bg-gray-100 rounded-lg mt-8 p-6">
      <h1 className="text-start mb-2 p-3 text-gray-500 font-semibold">
        Pending Shoplogos
      </h1>
      <div className="rounded-lg border p-2 shadow-lg bg-white w-full overflow-y-auto">
        <table className="bg-white w-full">
          <thead>
            <tr className="border-b border-black">
              <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                Retailer Name
              </th>
              <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                Mobile Number
              </th>
              <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                Status
              </th>
              <th className="px-4 py-4 border-b border-black text-center text-sm font-semibold text-gray-800">
                Shop Logo
              </th>
            </tr>
          </thead>
          <tbody>
            {shopLogoPendingRequests?.length > 0 ? (
              shopLogoPendingRequests.map((element, index) => (
                <tr
                  key={index}
                  className="border border-l-0 border-r-0 hover:bg-gray-100"
                >
                  <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                    {element.retailer?.name || "N/A"}
                  </td>
                  <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                    {element.retailer?.mobile || "N/A"}
                  </td>
                  <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700 text-center">
                    <span
                      className={`font-medium ${
                        element.status === 1
                          ? "text-green-600"
                          : element.status === 2
                          ? "text-red-600"
                          : "text-cyan-700"
                      }`}
                    >
                      {element.status === 1
                        ? "Approved"
                        : element.status === 2
                        ? "Rejected"
                        : "Pending"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center whitespace-no-wrap border-b border-gray-200">
                    <div className="flex justify-center ">
                      <button
                        type="button"
                        onClick={() => handleViewLogo(element)}
                        className="bg-green-700 hover:bg-green-800 text-white text-sm font-medium py-1 px-2 rounded-full mr-1 whitespace-no-wrap sm:text-base sm:px-4"
                      >
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="px-4 py-4 text-center text-gray-700 text-sm font-semibold"
                >
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {popup && selectedLogoData && (
          <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex justify-center items-center z-50">
            <div className="bg-white w-11/12 sm:w-3/4 lg:w-1/2 p-4 md:p-6 rounded-lg shadow-lg h-auto overflow-y-auto">
              {/* Modal Header */}
              <div className="flex items-center justify-between bg-slate-700 text-white font-semibold py-2 px-3 rounded-md">
                <span>Shop Logo</span>
                <button
                  onClick={handleClosePopup}
                  className="hover:bg-gray-500 text-white font-bold py-1 px-1 rounded-full"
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

              <div className="flex flex-col md:flex-row justify-start mt-4 space-y-4 md:space-y-0 md:space-x-8">
                <img
                  src={`${BASE_URL}/${selectedLogoData.retailerShopLogo}`}
                  alt={`${selectedLogoData.retailer?.name} retailer Shop Logo`}
                  className="max-w-full max-h-72 object-contain rounded-lg border border-gray-300 shadow"
                />

                <div className="flex flex-col ml-4 w-full md:w-1/2">
                  <div className="flex items-center border border-gray-400 w-full shadow-lg rounded-full text-md flex px-2 py-2 justify-between text-gray-500 font-semibold ">
                    <h1 className="ml-4">Status</h1>
                    <select
                      className="cursor-pointer form-select outline-none  rounded-3xl p-2 bg-white shadow-sm w-1/2"
                      onChange={(event) =>
                        setSelectedStatus(event.target.value)
                      }
                    >
                      <option value="" disabled>
                        Select Status
                      </option>
                      <option value="1">Approved</option>
                      <option value="2">Rejected</option>
                    </select>
                  </div>

                  <button
                    className="cursor-pointer bg-blue-500 text-white p-2 w-full md:w-auto rounded-3xl mt-4"
                    onClick={() => {
                      handleShopLogoStatus(
                        selectedStatus,
                        selectedLogoData._id
                      );
                      setPopup(false);
                    }}
                    disabled={!selectedStatus}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingShopLogos;
