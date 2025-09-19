import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import { defaults } from "chart.js/auto";
import { AuthContext } from "../auth/AuthContext";
import { Link } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_BASE_URL;

defaults.maintainAspectRatio = false;
defaults.responsive = true;
defaults.plugins.title.display = true;
defaults.plugins.title.align = "start";
defaults.plugins.title.font.size = 20;
defaults.plugins.title.color = "black";

const AdminDashboard = () => {
  const [modelCount, setModelCount] = useState({});
  const [variantsCount, setVariantsCount] = useState({});
  const [userCount, setUsersCount] = useState({ customer: {}, retailer: {} });
  const [enquiryCount, setEnquiryCount] = useState({});
  const [monthlyEnquiryCount, setMonthlyEnquiryCount] = useState({});
  const [monthlyUsersCount, setMonthlyUsersCount] = useState({});
  const [staffRetailersCount, setStaffRetailersCount] = useState({});
  const [tenEnquires, setTenEnquires] = useState([]);
  const [staffActiveRetailers, setActiveStaffRetailers] = useState([]);
  const { userRole, logout } = useContext(AuthContext);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const modelsCount = await axios.get(`${BASE_URL}/models-count`);
        setModelCount(modelsCount.data);

        const variantsCount = await axios.get(`${BASE_URL}/variants-count`);
        setVariantsCount(variantsCount.data);

        const userCounts = await axios.get(
          `${BASE_URL}/customer-retailer-count`
        );
        setUsersCount(userCounts.data);

        const enquiryCounts = await axios.get(`${BASE_URL}/enquiry-count`);
        setEnquiryCount(enquiryCounts.data);

        const monthlyEnquiryCounts = await axios.get(
          `${BASE_URL}/monthly-enquired-count`
        );
        setMonthlyEnquiryCount(monthlyEnquiryCounts.data);

        const monthlyUsersCount = await axios.get(
          `${BASE_URL}/monthly-customer-retailer-count`
        );
        setMonthlyUsersCount(monthlyUsersCount.data);

        const staffretailersCount = await axios.get(
          `${BASE_URL}/staff-retailers-count`
        );
        setStaffRetailersCount(staffretailersCount.data);

        const tenEnquiresCount = await axios.get(
          `${BASE_URL}/latest-ten-enquiries`
        );
        setTenEnquires(tenEnquiresCount.data);

        const activeStaffRetailersCount = await axios.get(
          `${BASE_URL}/your-active-retailers`
        );
        if (activeStaffRetailersCount) {
          setActiveStaffRetailers(activeStaffRetailersCount.data);
        } else {
          console.log("No data available");
        }
      } catch (error) {
        console.error("Error Fetching Model data: ", error);
      }
    };

    fetchDashboardData();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-US", { timeZone: "UTC" });
  };

  const enquiryDataArray = monthlyEnquiryCount
    ? [
        monthlyEnquiryCount.jan || 0,
        monthlyEnquiryCount.feb || 0,
        monthlyEnquiryCount.mar || 0,
        monthlyEnquiryCount.apr || 0,
        monthlyEnquiryCount.may || 0,
        monthlyEnquiryCount.jun || 0,
        monthlyEnquiryCount.jul || 0,
        monthlyEnquiryCount.aug || 0,
        monthlyEnquiryCount.sep || 0,
        monthlyEnquiryCount.oct || 0,
        monthlyEnquiryCount.nov || 0,
        monthlyEnquiryCount.dec || 0,
      ]
    : [];

  const retailerDataArray =
    monthlyUsersCount && monthlyUsersCount.retailers
      ? [
          monthlyUsersCount.retailers.jan || 0,
          monthlyUsersCount.retailers.feb || 0,
          monthlyUsersCount.retailers.mar || 0,
          monthlyUsersCount.retailers.apr || 0,
          monthlyUsersCount.retailers.may || 0,
          monthlyUsersCount.retailers.jun || 0,
          monthlyUsersCount.retailers.jul || 0,
          monthlyUsersCount.retailers.aug || 0,
          monthlyUsersCount.retailers.sep || 0,
          monthlyUsersCount.retailers.oct || 0,
          monthlyUsersCount.retailers.nov || 0,
          monthlyUsersCount.retailers.dec || 0,
        ]
      : [];

  const customerDataArray =
    monthlyUsersCount && monthlyUsersCount.customers
      ? [
          monthlyUsersCount.customers.jan || 0,
          monthlyUsersCount.customers.feb || 0,
          monthlyUsersCount.customers.mar || 0,
          monthlyUsersCount.customers.apr || 0,
          monthlyUsersCount.customers.may || 0,
          monthlyUsersCount.customers.jun || 0,
          monthlyUsersCount.customers.jul || 0,
          monthlyUsersCount.customers.aug || 0,
          monthlyUsersCount.customers.sep || 0,
          monthlyUsersCount.customers.oct || 0,
          monthlyUsersCount.customers.nov || 0,
          monthlyUsersCount.customers.dec || 0,
        ]
      : [];

  const { customer, retailer } = userCount;

  return (
    <div className="w-100">
      <h2 className="text-lg text-gray-400 font-semibold ml-10 mt-14">
        Graph & Charts
      </h2>
      <div className="flex flex-col gap-4 bg-white rounded-lg shadow-lg md:mx-4 lg:mx-6 max-xl:8 my-4 max-sm:mx-2 p-6 sm:p-6 md:p-8 w-100">
        {userRole === 1 && (
          <div className="p-4 sm:p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100">
            <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900">
              Your Retailers
            </h5>
            <p className="text-gray-700 font-semibold pl-2">
              Picked : {staffRetailersCount.pickedCount}
            </p>
            <p className="text-gray-700 font-semibold pl-2">
              Follow Up : {staffRetailersCount.followUpCount}
            </p>
            <p className="text-gray-700 font-semibold pl-2">
              Not Answered : {staffRetailersCount.notAnsweredCount}
            </p>
            <p className="text-gray-700 font-semibold pl-2">
              Not Interested : {staffRetailersCount.notInterestedCount}
            </p>
            <p className="text-gray-700 font-semibold pl-2">
              Completed : {staffRetailersCount.CompletedCount}
            </p>
            <p className="text-gray-700 font-semibold bg-red-100 rounded-md mt-2 pl-2">
              Subscribed :{" "}
              <span className="">{staffRetailersCount.subscribedCount}</span>
            </p>

            <h3 className="font-medium text-lg mt-3">
              Your Activated Retailers
            </h3>
            <div className="bg-white shadow rounded  mb-10 overflow-x-auto ">
              <table className="table-auto w-full h-full">
                <thead>
                  <tr className="bg-green-500">
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-left text-sm font-semibold text-white">
                      Date
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-left text-sm font-semibold text-white">
                      Shop Name
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-left text-sm font-semibold text-white">
                      Mobile
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-left text-sm font-semibold text-white">
                      Email
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-left text-sm font-semibold text-white">
                      Longitude
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-left text-sm font-semibold text-white">
                      Latitude
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {staffActiveRetailers.map((activeRetailers) => (
                    <tr
                      key={activeRetailers._id}
                      className="border border-l-0 border-r-0 hover:bg-gray-100"
                    >
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700">
                        {formatDate(activeRetailers.date)}
                      </td>
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700">
                        {activeRetailers.retailer.name}
                      </td>

                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700">
                        {activeRetailers.retailer.mobile}
                      </td>
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700">
                        {activeRetailers.retailer.email}
                      </td>
                      <td className="px-4 py-2 whitespace-wrap text-center">
                        {activeRetailers.retailer.longitude}
                      </td>
                      <td className="px-4 py-2 whitespace-wrap text-center">
                        {activeRetailers.retailer.latitude}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {userRole === 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 sm:p-6 border border-gray-200 rounded-lg shadow-2xl  bg-gray-900 space-y-1">
                <h5 className="mb-2 text-xl pb-1 text-white font-semibold tracking-tight">
                  Products
                </h5>
                <div className="flex justify-between text-white font-semibold text-sm w-full">
                  <span>Total models</span>
                  <span>{modelCount.totalModelCount}</span>
                </div>
                <div className="flex justify-between text-white font-semibold text-sm w-full">
                  <span>Total active models</span>
                  <span>{modelCount.activeModelCount}</span>
                </div>
                <hr />
                <div className="flex justify-between text-white font-semibold text-sm w-full">
                  <span>Total variants </span>
                  <span>{variantsCount.totalVariantsCount}</span>
                </div>
                <div className="flex justify-between text-white font-semibold text-sm w-full">
                  <span>Total active variants  </span>
                  <span>{variantsCount.activeVariantsCount}</span>
                </div>
              </div>

              <div className="p-4 sm:p-6 border border-gray-200 rounded-lg shadow-2xl  bg-gray-900 space-y-1">
                <h5 className="mb-2 text-xl  border-gray-200  pb-1 text-white font-semibold tracking-tight">
                  Customers
                </h5>
                <div className="flex justify-between text-white font-semibold text-sm w-full">
                  <span>Today</span>
                  <span>{customer?.todayAddedCustomerCount}</span>
                </div>
                <div className="flex justify-between text-white font-semibold text-sm w-full">
                  <span>Week</span>
                  <span>{customer?.weekAddedCustomerCount}</span>
                </div>
                <div className="flex justify-between text-white font-semibold text-sm w-full">
                  <span>Month</span>
                  <span>{customer?.monthAddedCustomerCount}</span>
                </div>
                <div className="flex justify-between text-white font-semibold text-sm w-full">
                  <span>Active Customers</span>
                  <span>{customer?.activeCustomers}</span>
                </div>
              </div>

              <div className="p-4 sm:p-6 border border-gray-200 rounded-lg shadow-2xl bg-gray-900 space-y-1">
                <h5 className="mb-2 text-xl  pb-1  text-white font-semibold tracking-tight">
                  Retailers
                </h5>
                <div className="flex justify-between  text-white font-semibold text-sm w-full">
                  <span>Today</span>
                  <span>{retailer?.todayAddedRetailerCount}</span>
                </div>
                <div className="flex justify-between text-white font-semibold text-sm w-full">
                  <span>Week</span>
                  <span>{retailer?.weekAddedRetailerCount}</span>
                </div>
                <div className="flex justify-between text-white font-semibold text-sm w-full">
                  <span>Month</span>
                  <span>{retailer?.monthAddedRetailerCount}</span>
                </div>
                <div className="flex justify-between  text-white font-semibold text-sm w-full">
                  <span>Subscribed Retailers</span>
                  <span>{retailer?.activeRetailers}</span>
                </div>
              </div>

              <div className="p-4 sm:p-6 border border-gray-200 rounded-lg shadow-2xl  bg-gray-900 space-y-1">
                <h5 className="mb-2 text-xl text-white pb-1 border-gray-800 font-semibold tracking-tight">
                  Enquiries
                </h5>
                <div className="flex justify-between border-gray-800 font-semibold text-sm w-full text-white">
                  <span>Today</span>
                  <span>{enquiryCount.todayEnquiry}</span>
                </div>
                <div className="flex justify-between border-gray-800 font-semibold text-sm w-full text-white">
                  <span>Week</span>
                  <span>{enquiryCount.weekEnquiry}</span>
                </div>
                <div className="flex justify-between border-gray-800 font-semibold text-sm w-full text-white">
                  <span>Month</span>
                  <span>{enquiryCount.monthEnquiry}</span>
                </div>
                <div className="flex justify-between border-gray-800 font-semibold text-sm w-full text-white">
                  <span>Total Enquiries</span>
                  <span>{enquiryCount.totalEnquiry}</span>
                </div>
              </div>
            </div>

            <div className="w-full h-80 sm:h-96 bg-white border border-black p-6 rounded-md mt-5">
              <Line
                data={{
                  labels: [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun",
                    "Jul",
                    "Aug",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec",
                  ],
                  datasets: [
                    {
                      label: "Retailers",
                      data: retailerDataArray,
                      backgroundColor: "rgba(255, 165, 0, 0.2)",
                      borderColor: "#FFA500",
                      borderWidth: 1,
                    },
                    {
                      label: "Customers",
                      data: customerDataArray,
                      backgroundColor: "rgba(0, 128, 0, 0.2)",
                      borderColor: "#008000",
                      borderWidth: 1,
                    },
                    {
                      label: "Enquiries",
                      data: enquiryDataArray,
                      backgroundColor: "rgba(21, 61, 59, 0.2)",
                      borderColor: "#153d3b",
                      borderWidth: 1,
                    },
                  ],
                }}
                options={{
                  elements: {
                    line: {
                      tension: 0.5,
                    },
                  },
                  plugins: {
                    title: {
                      text: "Monthly Users & Enquiries",
                      display: true,
                      color: "#000",
                      font: {
                        weight: 400,
                      },
                    },
                  },
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      min: 0,
                      max: 1000,
                      ticks: {
                        stepSize: 100,
                        callback: function (value) {
                          const start = Math.floor(value / 100) * 100;
                          const end = start + 99;
                          if (value === 0) {
                            return "0";
                          } else if (value >= 1000) {
                            return "1000+";
                          } else {
                            return `${start}`;
                          }
                        },
                        maxTicksLimit: 100,
                      },
                    },
                  },
                }}
              />
            </div>

            <h3 className="font-medium text-lg mt-3">Latest Enquires</h3>
            <div className="bg-white shadow rounded  mb-10 overflow-x-auto ">
              <table className="table-auto w-full h-full">
                <thead>
                  <tr className="bg-gray-800">
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-left text-sm font-semibold text-white">
                      Date Time
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-left text-sm font-semibold text-white">
                      Product Name
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-left text-sm font-semibold text-white">
                      Shop Name
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-left text-sm font-semibold text-white">
                      Shop Number
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-left text-sm font-semibold text-white">
                      Customer Name
                    </th>
                    <th className="px-4 py-2 border-b-2 border-gray-300 text-left text-sm font-semibold text-white">
                      Customer Number
                    </th>
                  </tr>
                </thead>
                {/* <tbody>
                  {tenEnquires.map((enquiryItem) => (
                    <tr
                      key={enquiryItem._id}
                      className="border border-l-0 border-r-0 hover:bg-gray-100"
                    >
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700">
                        {formatDate(enquiryItem.date)}
                      </td>
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700">
                        {enquiryItem.product.productName}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-700 hover:text-blue-700">
                        <Link
                          to={`/view-enquiry-history/${enquiryItem.shop._id}`}
                        >
                          <div className="relative group">
                            {enquiryItem.shop.shopName}
                            <span className="absolute left-2/3 transform -translate-x-2/3 -translate-y-0.1  w-max p-1 bg-gray-600 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity">
                              View Enquiries
                            </span>
                          </div>
                        </Link>
                      </td>
                      <td className="px-4 py-4 whitespace-wrap text-sm text-gray-700">
                        {enquiryItem.shop.shopNumber}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-700 hover:text-blue-700">
                        <Link
                          to={`/view-enquiry-history/${enquiryItem.customer._id}`}
                        >
                          <div className="relative group">
                            {enquiryItem.customer.customerName}
                            <span className="absolute left-2/3 transform -translate-x-2/3 -translate-y-0.1  w-max p-1 bg-gray-600 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity">
                              View Enquiries
                            </span>
                          </div>
                        </Link>
                      </td>
                      <td className="px-4 py-2 whitespace-wrap text-center">
                        {enquiryItem.customer.customerNumber}
                      </td>
                    </tr>
                  ))}
                </tbody> */}
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
export default AdminDashboard;
