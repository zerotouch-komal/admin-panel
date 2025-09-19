import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { RiCoupon2Line } from "react-icons/ri";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const Coupon = ({ subscriptionPlans }) => {
  const [coupons, setCoupons] = useState([]);
  const [couponData, setCouponData] = useState({
    couponCode: "",
    discount: "",
    isPercent: false,
    couponStartDate: "",
    couponEndDate: "",
    city: "",
    state: "",
    selectedPlan: "",
  });
  useEffect(() => {
    const fetchCouponsData = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/coupons`);
        setCoupons(response.data);
      } catch (error) {
        console.error("Error fetching coupons data:", error);
        toast.error("Error fetching coupons data", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }
    };
    fetchCouponsData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCouponData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    if (
      !couponCode ||
      !discount ||
      !couponStartDate ||
      !couponEndDate ||
      !city ||
      !state ||
      !selectedPlan
    ) {
      toast.error("All fields are required", {
        position: "bottom-right",
        autoClose: 5000,
      });
      return;
    }

    e.preventDefault();
    try {
      await axios.post(`${BASE_URL}/create-coupon`, couponData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      toast.success("Coupon added successfully!", {
        position: "bottom-right",
        autoClose: 5000,
      });

      setCouponData({
        couponCode: "",
        discount: "",
        isPercent: false,
        couponStartDate: "",
        couponEndDate: "",
        city: "",
        state: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Error submitting form", {
        position: "bottom-right",
        autoClose: 5000,
      });
    }
  };

  return (
    <div className="mt-8 bg-slate-100 p-6 rounded-lg">
      <div className="bg-gray-100 rounded-lg">
        <h1 className="text-start mb-2 p-3 text-gray-500 font-semibold">
          Subscription & Coupons
        </h1>
        <div className="rounded-lg border p-2 shadow-md bg-white w-full overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {coupons.length > 0 ? (
              coupons.map((coupon) => (
                <div
                  key={coupon._id}
                  className="bg-white rounded-lg border border-slate-300 p-6 hover:bg-slate-50"
                >
                  <h2 className="flex items-center justify-between gap-1 text-lg font-semibold mb-2 text-gray-700">
                    {coupon.couponCode} <RiCoupon2Line />
                  </h2>
                  <p className="text-gray-500 mb-4">
                    Discount:{" "}
                    {coupon.isPercent
                      ? `${coupon.discount}%`
                      : `₹${coupon.discount}`}
                  </p>
                  <p className="text-gray-500 mb-4">
                    Valid from{" "}
                    {new Date(coupon.couponStartDate).toLocaleDateString()} to{" "}
                    {new Date(coupon.couponEndDate).toLocaleDateString()}
                  </p>
                  <p className="text-gray-500 mb-4">
                    Location: {coupon.city}, {coupon.state}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 w-full py-2">
                No data found
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4">
        <h1 className="w-full text-start mb-2 p-3 text-gray-500 font-semibold rounded-lg">
          Add Coupon
        </h1>
        <form
          className="w-full shadow-lg p-4 border rounded-lg bg-white"
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Coupon Code
              </label>
              <input
                type="text"
                name="couponCode"
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                placeholder="Enter coupon code"
                value={couponData.couponCode}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4">
              <h2 className="block text-gray-700 font-medium mb-2">
                Subscription Plan
              </h2>
              <select
                value={couponData.selectedPlan}
                onChange={handleChange}
                name="selectedPlan"
                className="border p-2 border-gray-300 outline-none rounded-lg w-full"
              >
                <option value="" disabled>
                  Select Plan
                </option>
                {subscriptionPlans.map((plan) => (
                  <option key={plan._id} value={plan._id}>
                    {plan.type}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Discount
              </label>
              <input
                type="text"
                name="discount"
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                placeholder="Enter discount amount or percentage"
                value={couponData.discount}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4 flex items-center gap-4">
              <label className="block text-gray-700 font-medium">
                Percentage
              </label>
              <input
                type="checkbox"
                name="isPercent"
                className=""
                checked={couponData.isPercent}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Coupon Start Date
              </label>
              <input
                type="date"
                name="couponStartDate"
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                value={couponData.couponStartDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Coupon End Date
              </label>
              <input
                type="date"
                name="couponEndDate"
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none"
                value={couponData.couponEndDate}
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
                placeholder="Enter city name"
                value={couponData.city}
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
                placeholder="Enter state name"
                value={couponData.state}
                onChange={handleChange}
                required
              />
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
  );
};

export default Coupon;
