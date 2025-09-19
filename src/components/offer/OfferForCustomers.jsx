import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const Offer = () => {
  const { retailerId } = useParams();
  const [offer, setOffer] = useState(null);
  const [customerOffers, setCustomerOffers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/view-all-customer-offers`
        );
        setCustomerOffers(response.data);
      } catch (error) {
        console.error("Error fetching offer for customers: ", error);
      }
    };
    fetchData();
  }, []);

  const handleOffer = (event) => {
    const file = event.target.files[0];
    setOffer(file);
  };

  const submit = async () => {
    if (!offer) {
      toast.error("Please select an image file!", {
        position: "bottom-right",
        autoClose: 5000,
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", offer);

      const response = await axios.post(
        `${BASE_URL}/offer/${retailerId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      toast.success("Offer added successfully!", {
        position: "bottom-right",
        autoClose: 5000,
      });
    } catch (error) {
      console.error("Error Adding Offer:", error);
      toast.error("Error updating!", {
        position: "bottom-right",
        autoClose: 5000,
      });
    }
  };

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">OFFER</h2>
      <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:mx-8 max-sm:mx-2 my-4 shadow-lg p-6">
        <div className="mb-6 border border-gray-600 rounded-lg shadow-lg bg-sky-950 p-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <h1 className="font-semibold mb-2 text-white md:w-36">
              Upload Offer Image
            </h1>
            <input
              type="file"
              className="font-semibold w-full md:w-80 text-white"
              onChange={handleOffer}
            />
          </div>
          <button
            className="text-gray-700 w-full hover:bg-blue-400 bg-blue-300 p-2 rounded-md font-semibold px-8 mt-4"
            onClick={submit}
          >
            Submit
          </button>
        </div>

        <div className="mt-6">
          {customerOffers.length > 0 ? (
            customerOffers.map((offer) => (
              <div
                key={offer._id}
                className="mb-6 p-4 border border-gray-600 rounded-lg shadow-lg"
              >
                <img
                  src={`${BASE_URL}/${offer.photos}`}
                  alt="Offer"
                  className="w-full h-48 object-cover rounded-md border border-gray-200"
                />
                <p className="text-gray-500 font-semibold mt-2">
                  Status: {offer.isActive ? "Active" : "Inactive"}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 font-semibold">No offers available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Offer;
