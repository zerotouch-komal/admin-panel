import React, { useState, useEffect } from "react";
import axios from "axios";
import { fetchBannersOfRetailers } from "../../../utilities/Utilities";

const BASE_URL = import.meta.env.VITE_BASE_URL;
import Toggle from "react-toggle";
import { useNavigate } from "react-router-dom";

const PendingOffers = () => {
  const [banners, setBanners] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const bannersResponse = await fetchBannersOfRetailers();
        setBanners(bannersResponse);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };

    loadData();
  }, []);

  const handleBannerIsActive = (isActive, offerId) => {

    const setBannerIsActive = async () => {
      try {
        const response = await axios.post(
          `${BASE_URL}/set-banner-isActive/${offerId}`,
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
    setBannerIsActive();
  };
  const handleBannerDetails = (offerId) => {
    navigate(`/retailer-banner-details/${offerId}`);
  };

  return (
    <div className="mt-8 bg-slate-100 p-6 rounded-lg">
      <div className="bg-gray-100 rounded-lg">
        <h1 className="text-start mb-2 p-3 text-gray-500 font-semibold">
          Pending Offers
        </h1>
        {banners &&
          banners.map((element, index) => (
            <div key={index}>
              <div className="border bg-white rounded-lg shadow-lg p-4 mt-4">
                <div
                  onClick={() => handleBannerDetails(element._id)}
                  className="flex flex-col sm:flex-row items-center"
                >
                  <img
                    src={`${BASE_URL}/${element.banner}`}
                    alt={`${element.retailer?.name} Banner`}
                    className="w-full sm:w-40 h-36 object-cover rounded-lg"
                  />
                  <div className="mt-4 sm:mt-0 sm:ml-4 text-center sm:text-left">
                    <h1 className="text-lg sm:text-xl font-bold text-gray-800">
                      {element.retailer?.name}
                    </h1>
                    <p className="text-gray-600 text-sm mt-1">
                      Mobile: {element.retailer?.mobile}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-center mt-4">
                  <h4 className="text-cyan-700 font-medium text-center sm:text-left">
                    Status: <span className="text-gray-700">Active</span>
                  </h4>
                  <Toggle
                    defaultChecked={element.isActive}
                    icons={false}
                    onChange={(event) =>
                      handleBannerIsActive(event.target.checked, element._id)
                    }
                    className="mt-2 sm:mt-0 ml-0 sm:ml-2"
                  />
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default PendingOffers;
