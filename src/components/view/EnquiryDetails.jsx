import React, { useState, useEffect } from "react";
import axios from "axios";
const BASE_URL = import.meta.env.VITE_BASE_URL;
import { useLocation } from "react-router-dom";

const EnquiryDetails = () => {
  const location = useLocation();
  const { customerId, retailerId, productId } = location.state || {};
  const [enquiryDetails, setEnquiryDetails] = useState({});

  useEffect(() => {
    const fetchEnquiryDetails = async () => {
      const response = await axios.post(
        `${BASE_URL}/enquiry-details`,
        {
          customerId,
          retailerId,
          productId,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      setEnquiryDetails(response.data);
    };
    fetchEnquiryDetails();
  }, [customerId, retailerId, productId]);

  const groupMessagesByDate = () => {
    const grouped = {};
    enquiryDetails.chatData?.messages?.forEach((message) => {
      const date = new Date(message.timestamp).toLocaleDateString();
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(message);
    });
    return grouped;
  };

  const groupedMessages = groupMessagesByDate();

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        ENQUIRY DETAILS
      </h2>
      <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:8 max-sm:mx-2 my-4 shadow-lg p-6">
        <div className="bg-gray-100 p-6 rounded-lg mb-4 ">
          <h1 className="w-full text-start mb-2 p-3 text-gray-500 font-bold  rounded-lg">
            Basic Details
          </h1>
          <div className="flex flex-col gap-2 p-4 bg-white border rounded-lg ">
            <h1 className="font-semibold text-gray-500">
              Retailers response date :{" "}
              <span className="font-semibold text-gray-700">
                {new Date(enquiryDetails.responseData).toLocaleString()}
              </span>
            </h1>
            <h1 className="font-semibold text-gray-500">
              Response :{" "}
              <span className="font-semibold text-gray-700">
                {enquiryDetails.hasRetailerIdInMessages ? "Responded" : "Pending..."}
              </span>
            </h1>
            <h1 className="font-semibold text-gray-500">
              Retailer :{" "}
              <span className="font-semibold text-gray-700">
                {enquiryDetails.chatData?.retailer?.name || "NA"}
              </span>
            </h1>
            <h1 className="font-semibold text-gray-500">
              Customer :{" "}
              <span className="font-semibold text-gray-700">
                {" "}
                {enquiryDetails.chatData?.customer?.name || "NA"}
              </span>
            </h1>
            <h1 className="font-semibold text-gray-500">
              Product :{" "}
              <span className="font-semibold text-gray-700">
                {" "}
                {enquiryDetails.chatData?.product?.product?.productName || "NA"}
              </span>
            </h1>
          </div>
        </div>
        <div className="bg-gray-100 p-6 rounded-lg">
          <h1 className="w-full text-start mb-2 p-3 text-gray-500 font-bold rounded-lg">
            Messages
          </h1>
          <div className="max-w-2xl  p-4 rounded-lg border shadow-lg bg-white w-full overflow-y-auto h-96">
            {Object.keys(groupedMessages).length === 0 ? (
              <div className="flex justify-center items-center h-full">
                <span className="text-gray-500 text-lg">
                  No chats available
                </span>
              </div>
            ) : (
              Object.entries(groupedMessages).map(([date, messages]) => (
                <div key={date}>
                  <div className="text-center my-4">
                    <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-sm">
                      {date}
                    </span>
                  </div>
                  {messages.map((message, index) => (
                    <div key={index} className="mb-4">
                      <div
                        className={`flex ${
                          message.sender === retailerId
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`inline-block p-2 rounded-lg max-w-full md:max-w-1/2 ${
                            message.sender === retailerId
                              ? "bg-blue-500 text-white"
                              : "bg-gray-300 text-black"
                          }`}
                        >
                          <span className="block font-semibold text-gray-600">
                            {message.sender === retailerId
                              ? enquiryDetails.chatData?.retailer?.name
                              : message.sender === customerId
                              ? enquiryDetails.chatData?.customer?.name
                              : "Unknown"}
                          </span>
                          <span className="font-semibold block">
                            {message.content}
                          </span>

                          {message.image && (
                            <img
                              className="w-full h-auto max-h-40 rounded-lg mt-2"
                              src={`${BASE_URL}/${message.image}`}
                              alt="Image"
                            />
                          )}
                          <span className="block text-xs text-right mt-2">
                            {new Date(message.timestamp).toLocaleTimeString(
                              [],
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnquiryDetails;
