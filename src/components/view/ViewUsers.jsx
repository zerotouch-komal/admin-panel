import React, { useState, useEffect } from "react";
import Retailer from "./ViewRetailers";
import Customer from "./ViewCustomers";
import { useNavigate } from "react-router-dom";
import { MdOutlinePending } from "react-icons/md";

const Users = () => {
  const navigate = useNavigate();
  const [isRetailerView, setIsRetailerView] = useState(true);

  const handleOfferForRetailerPage = () => {
    navigate(`/offer-for-retailers`);
  };

  const handlePendingOffersPage = () => {
    navigate(`/pending-retailers-data`);
  };

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">USERS</h2>
      <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:8 max-sm:mx-2 my-4 shadow-lg p-6">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center">
          <div className="flex flex-wrap lg:flex-no-wrap lg:justify-start items-center">
            <button
              className={`mr-4 px-4 py-2 ml-2 rounded-3xl overflow-hidden shadow-2xl ${
                isRetailerView ? "bg-gray-800 text-white" : "bg-gray-200"
              }`}
              onClick={() => setIsRetailerView(true)}
            >
              Retailers
            </button>
            <button
              className={`px-4 py-2 rounded-3xl overflow-hidden shadow-2xl ${
                !isRetailerView ? "bg-gray-800 text-white" : "bg-gray-200"
              }`}
              onClick={() => setIsRetailerView(false)}
            >
              Customers
            </button>
          </div>
          <div className="flex">
            <button
              className="bg-yellow-400 border  p-2 rounded-full hover:bg-yellow-300 text-white px-3 mt-6  lg:mt-0 lg:mr-5"
              onClick={(e) => {
                e.stopPropagation();
                handlePendingOffersPage();
              }}
            >
              <span className="flex items-center text-black gap-2 ">
                <MdOutlinePending />Pending Retailer's Details
              </span>
            </button>
            <button
              className="bg-green-800 p-2 rounded-full hover:bg-green-700 text-white px-3 mt-6 lg:mt-0 lg:mr-5"
              onClick={(e) => {
                e.stopPropagation();
                handleOfferForRetailerPage();
              }}
            >
              Offer for retailers
            </button>
          </div>
        </div>

        {isRetailerView ? <Retailer /> : <Customer />}
      </div>
    </div>
  );
};

export default Users;
