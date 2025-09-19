import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_BASE_URL;

const SpecificationKeysList = () => {
  const [specifications, setSpecifications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSpecifications = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/specifications`);
        setSpecifications(response.data);
      } catch (error) {
        console.error("Error Fetching Specifications : ", error);
      }
    };
    fetchSpecifications();
  }, []);

  const handleUpdateSpecification = (Id) => {
    navigate(`/update-specification-keys/${Id}`);
  };

  return (
    <>
      <div className="w-full">
        <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
          UPDATE SPECIFICATION KEYS
        </h2>
        <div className="bg-white rounded-lg md:mx-4 lg:mx-6 xl:mx-8 sm:mx-2 my-4 shadow-lg p-6 sm:p-10">
          <table className="w-full border-collapse border border-gray-200 mb-8 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-2 sm:px-4 py-2 border-b-2 border-gray-300 text-left text-sm sm:text-lg font-semibold text-gray-700">
                  Name
                </th>
                <th className="px-2 sm:px-4 py-2 border-b-2 border-gray-300 text-left text-sm sm:text-lg font-semibold text-gray-700">
                  Category
                </th>
                <th className="px-2 sm:px-4 py-2 border-b-2 border-gray-300 text-left text-sm sm:text-lg font-semibold text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {specifications.length > 0 ? (
                specifications.map((value, index) => (
                  <tr key={index} className="hover:bg-gray-50 border-b">
                    <td className="px-2 sm:px-4 py-4 whitespace-wrap font-semibold text-sm  sm:text-sm text-gray-700">
                      {value.name}
                    </td>
                    <td className="px-2 sm:px-4 py-4 whitespace-wrap text-xs sm:text-sm font-semibold text-gray-700">
                      {value.category.categoryName}
                    </td>
                    <td className="px-2 sm:px-6 py-4 whitespace-no-wrap font-semibold text-xs sm:text-md border-gray-200">
                      <button
                        className="bg-green-400 rounded-lg p-2 hover:bg-green-600 hover:text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUpdateSpecification(value._id);
                        }}
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="3"
                    className="px-4 py-4 text-center text-sm text-gray-700"
                  >
                    No specifications available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default SpecificationKeysList;
