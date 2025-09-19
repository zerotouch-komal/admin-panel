import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import {
  fetchRetailerDetails,
  fetchRetailerSubscribeDetails,
  fetchRetailerTransactions,
} from "../../utilities/Utilities";

const SubscriptionDetails = () => {
  const [retailerDetails, setRetailerDetails] = useState({});
  const [retailerSubscribeDetails, setRetailerSubscribeDetails] = useState({});
  const [retailerTransactions, setRetailerTransactions] = useState([]);
  const { retailerId } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const retailerDetails = await fetchRetailerDetails(retailerId);
        setRetailerDetails(retailerDetails);

        const subscribeDetails = await fetchRetailerSubscribeDetails(
          retailerId
        );
        setRetailerSubscribeDetails(subscribeDetails);

        const retailerTransactions = await fetchRetailerTransactions(
          retailerId
        );
        setRetailerTransactions(retailerTransactions);
      } catch (error) {
        console.error("Error fetching retailer transaction or details ", error);
      }
    };
    fetchData();
  }, [retailerId]);

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        SUBSRIPTION DETAILS
      </h2>
      <div className="bg-white rounded-lg shadow-lg p-8 md:mx-4 lg:mx-6 max-xl:mx-8 max-sm:mx-2 my-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          <div className="bg-gray-200 p-4 rounded-lg shadow-sm mb-6  border">
            <h2 className="text-md font-semibold text-gray-800 mb-4 bg-gray-50 rounded-lg p-2 ">
              Retailer Details
            </h2>
            <div className="grid grid-cols-1 p-2 sm:grid-cols-2 lg:grid-cols-2 gap-4">
              <p className="text-gray-700">
                <span className="font-medium">Name:</span>{" "}
                {retailerDetails.name || "N/A"}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Mobile:</span>{" "}
                {retailerDetails.mobile || "N/A"}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Email:</span>{" "}
                {retailerDetails.email || "N/A"}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Status:</span>{" "}
                {retailerDetails.isActive ? "Active" : "Inactive"}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Longitude:</span>{" "}
                {retailerDetails.longitude || "N/A"}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Latitude:</span>{" "}
                {retailerDetails.latitude || "N/A"}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Manager:</span>{" "}
                {retailerDetails.manager || "N/A"}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Picked Date:</span>{" "}
                {retailerDetails.pickedDate
                  ? new Date(retailerDetails.pickedDate).toLocaleDateString()
                  : "N/A"}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Last Status Change Date:</span>{" "}
                {retailerDetails.statusDate
                  ? new Date(retailerDetails.statusDate).toLocaleDateString()
                  : "N/A"}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Comment:</span>{" "}
                {retailerDetails.comment || "N/A"}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Subscription Expiry:</span>{" "}
                {retailerDetails.subscriptionExpiryDate
                  ? new Date(
                      retailerDetails.subscriptionExpiryDate
                    ).toLocaleDateString()
                  : "N/A"}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Is Sponsored:</span>{" "}
                {retailerDetails.isSponsored ? "Yes" : "No"}
              </p>
            </div>
          </div>

          <div className="bg-gray-200 p-4 rounded-lg shadow-sm mb-6 border">
            <h2 className="text-md font-semibold text-gray-800 mb-4 bg-gray-50 rounded-lg p-2">
              Subscription Details
            </h2>
            {retailerSubscribeDetails &&
            Object.keys(retailerSubscribeDetails).length > 0 ? (
              <div className="grid grid-cols-1 p-2 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <p className="text-gray-700">
                  <span className="font-medium">Mobile Number:</span>{" "}
                  {retailerSubscribeDetails.retailerNumber || "N/A"}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Package Type:</span>{" "}
                  {retailerSubscribeDetails.packageType || "N/A"}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Start Date:</span>{" "}
                  {retailerSubscribeDetails.startDate
                    ? new Date(
                        retailerSubscribeDetails.startDate
                      ).toLocaleDateString()
                    : "N/A"}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">End Date:</span>{" "}
                  {retailerSubscribeDetails.endDate
                    ? new Date(
                        retailerSubscribeDetails.endDate
                      ).toLocaleDateString()
                    : "N/A"}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Status:</span>{" "}
                  {retailerSubscribeDetails.isActive ? "Active" : "Inactive"}
                </p>
              </div>
            ) : (
              <p className="text-gray-700 p-2">No Subscription Details Found!</p>
            )}
          </div>
        </div>

        <div className="">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Transactions
          </h2>
          {retailerTransactions.length > 0 ? (
            <div className="space-y-4 ">
              {retailerTransactions.map((transaction, index) => (
                <div
                  key={index}
                  className="bg-gray-100 p-4 rounded-lg shadow-sm hover:bg-gray-200"
                >
                  <p className="text-gray-700">
                    <span className="font-medium">Mobile:</span>{" "}
                    {transaction.retailerNumber || "N/A"}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Transaction ID:</span>{" "}
                    {transaction.transactionId || "N/A"}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Initiate Date:</span>{" "}
                    {transaction.initiateDate
                      ? new Date(transaction.initiateDate).toLocaleDateString()
                      : "N/A"}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Start Date:</span>{" "}
                    {transaction.startDate
                      ? new Date(transaction.startDate).toLocaleDateString()
                      : "N/A"}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">End Date:</span>{" "}
                    {transaction.endDate
                      ? new Date(transaction.endDate).toLocaleDateString()
                      : "N/A"}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Amount:</span> ₹
                    {transaction.amount}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Status:</span>{" "}
                    {transaction.status || "N/A"}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Transaction Type:</span>{" "}
                    {transaction.transactionType || "N/A"}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-medium">Package Type:</span>{" "}
                    {transaction.packageType || "N/A"}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-700 p-2 ">No transactions available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubscriptionDetails;
