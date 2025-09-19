import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Coupon from "./CouponComponent";
import { fetchSubscriptionPlans } from "../../utilities/Utilities";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const Subscription = () => {
  const [subscriptionPlans, setSubscriptionPlans] = useState([]);
  const [subscriptionData, setSubscriptionData] = useState({
    days: "",
    price: "",
    type: "",
    city: "",
    state: "",
    benefit: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchSubscriptionPlans();
      setSubscriptionPlans(data);
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSubscriptionData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleBenefitChange = (index, value) => {
    const newBenefits = [...subscriptionData.benefit];
    newBenefits[index] = value;
    setSubscriptionData({ ...subscriptionData, benefit: newBenefits });
  };

  const addBenefit = () => {
    setSubscriptionData((prevData) => ({
      ...prevData,
      benefit: [...prevData.benefit, ""],
    }));
  };

  const removeBenefit = (index) => {
    const newBenefits = subscriptionData.benefit.filter((_, i) => i !== index);
    setSubscriptionData({ ...subscriptionData, benefit: newBenefits });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${BASE_URL}/subscription`,
        subscriptionData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Subscription plan added successfully!", {
        position: "bottom-right",
        autoClose: 5000,
      });

      setSubscriptionData({
        days: "",
        price: "",
        type: "",
        city: "",
        state: "",
        benefit: [],
      });

      const data = await fetchSubscriptionPlans();
      setSubscriptionPlans(data);
    } catch (error) {
      console.error("Error submitting form:", error);

      if (error.response && error.response.data && error.response.data.error) {
        toast.error(`Error: ${error.response.data.error}`, {
          position: "bottom-right",
          autoClose: 5000,
        });
      } else {
        toast.error("Error submitting form", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }
    }
  };

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        Subscription
      </h2>
      <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:mx-8 max-sm:mx-2 my-4 shadow-lg p-6">
        <div className="mt-8 bg-slate-100 p-6 rounded-lg">
          <div className="bg-gray-100 rounded-lg">
            <h1 className="text-start mb-2 p-3 text-gray-500 font-semibold">
              Our Current Subscription Plans
            </h1>
            <div className="rounded-lg border border-gray-200 shadow-lg bg-white w-full overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {subscriptionPlans.length > 0 ? (
                  subscriptionPlans.map((plan) => (
                    <div
                      key={plan._id}
                      className="bg-white rounded-lg border border-gray-300 p-6 shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out"
                    >
                      <div className="flex justify-between items-start mb-4">
                          <h2 className="text-xl font-semibold text-gray-800">
                            {plan.type.charAt(0).toUpperCase() +
                              plan.type.slice(1)}{" "}
                            Plan
                          </h2>
                          <h2 className="font-bold text-lg text-gray-500"> DAYS {plan.days}</h2>
                      </div>
                      <div className="text-gray-700 mb-4">
                        <p className="text-lg font-semibold">₹ {plan.price} </p>
                        <p className="text-sm mt-2">City: {plan.city}</p>
                        <p className="text-sm">State: {plan.state}</p>
                      </div>
                      {plan.details?.length > 0 ? (
                        <ul className="list-disc pl-4 text-gray-600">
                          {plan.details.map((benefit, index) => (
                            <li key={index} className="mb-1">
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-gray-500">No benefits listed</p>
                      )}


                      <div
                        className={`text-sm  px-2 py-1.5 rounded-full w-full ${
                          plan.isActive
                            ? "bg-green-100  text-green-800 "
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {plan.isActive ? "Active" : "Inactive"}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-gray-500 w-full py-6">
                    No data found
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-4">
            <h1 className="w-full text-start mb-2 p-3 text-gray-500 font-semibold rounded-lg">
              Add New Subscription Plan
            </h1>
            <form
              className="w-full shadow-lg p-4 border rounded-lg bg-white"
              onSubmit={handleSubmit}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    Days
                  </label>
                  <input
                    type="number"
                    name="days"
                    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                    placeholder="Enter Days"
                    value={subscriptionData.days}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    Price
                  </label>
                  <input
                    type="number"
                    name="price"
                    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                    placeholder="Enter Price"
                    value={subscriptionData.price}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    Type
                  </label>
                  <input
                    type="text"
                    name="type"
                    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                    placeholder="Enter type..."
                    value={subscriptionData.type}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                    placeholder="Enter city..."
                    value={subscriptionData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-medium mb-2">
                    State
                  </label>
                  <input
                    type="text"
                    name="state"
                    className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                    placeholder="Enter State..."
                    value={subscriptionData.state}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4 col-span-2">
                  <label className="block text-gray-700 font-medium mb-2">
                    Benefits
                  </label>
                  {subscriptionData.benefit.map((benefit, index) => (
                    <div key={index} className="flex items-center mb-2">
                      <input
                        type="text"
                        name={`benefit-${index}`}
                        className="w-2/4 border border-gray-300 rounded-lg p-2 focus:outline-none"
                        placeholder={`Benefit ${index + 1}`}
                        value={benefit}
                        onChange={(e) =>
                          handleBenefitChange(index, e.target.value)
                        }
                        required
                      />
                      <button
                        type="button"
                        onClick={() => removeBenefit(index)}
                        className="ml-2 text-red-400 border rounded-lg hover:bg-slate-50 p-2"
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
                  ))}
                  <button
                    type="button"
                    onClick={addBenefit}
                    className="text-blue-500"
                  >
                    + Add Benefit
                  </button>
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-green-800 text-white font-bold p-2 rounded-lg hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
        <Coupon subscriptionPlans={subscriptionPlans} />
      </div>
    </div>
  );
};

export default Subscription;
