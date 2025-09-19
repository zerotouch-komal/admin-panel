import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaSort } from "react-icons/fa";
import { useParams } from "react-router-dom";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
const BASE_URL = import.meta.env.VITE_BASE_URL;
import Toggle from "react-toggle";

const ViewRetailerProducts = () => {
  const { userId } = useParams();
  const [retailerProducts, setRetailerProducts] = useState([]);
  const [originalProducts, setOriginalProducts] = useState([]);
  const [uniqueSubscribedBrands, setUniqueSubscribedBrands] = useState({
    brandIsActive: {},
    uniqueProducts: [],
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sortOrderDropdownOpen, setSortOrderDropdownOpen] = useState(false);
  const [popup, setPopup] = useState(false);

  useEffect(() => {
    const fetchRetailerProducts = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/retailer-products/allProducts/${userId}`
        );
        if (Array.isArray(response.data)) {
          setRetailerProducts(response.data);
          setOriginalProducts(response.data);
        } else {
          console.error("Unexpected response format for retailer products");
          setRetailerProducts([]);
          setOriginalProducts([]);
        }
      } catch (error) {
        console.error("Error fetching retailer's product: ", error);
      }
    };
    fetchRetailerProducts();
  }, [userId]);

  const fetchUniqueBrand = async () => {
    try {
      const response = await axios.get(
        `${BASE_URL}/retailer-products/uniqueSubscribedBrands/${userId}`
      );
      setUniqueSubscribedBrands(response.data);
    } catch (error) {
      console.error("Error fetching retailer's product: ", error);
    }
  };

  const handleSortByChange = (option) => {
    if (option === "Default") {
      setRetailerProducts(originalProducts);
      setSortOrderDropdownOpen(false);
    } else {
      setSortBy(option);
      setSortOrderDropdownOpen(true);
    }
  };

  const handleSortOrderChange = (order) => {
    handleSort(sortBy, order);
  };

  const handleSort = (sortBy, sortOrder) => {
    const sortedProducts = [...retailerProducts].sort((a, b) => {
      if (sortBy === "ProductName") {
        return sortOrder === "asc"
          ? a.product.productName.localeCompare(b.product.productName)
          : b.product.productName.localeCompare(a.product.productName);
      } else if (sortBy === "Date") {
        return sortOrder === "asc"
          ? new Date(a.date) - new Date(b.date)
          : new Date(b.date) - new Date(a.date);
      } else if (sortBy === "Quantity") {
        return sortOrder === "asc"
          ? a.quantity - b.quantity
          : b.quantity - a.quantity;
      } else if (sortBy === "Price") {
        return sortOrder === "asc" ? a.price - b.price : b.price - a.price;
      }
      return 0;
    });
    setRetailerProducts(sortedProducts);
  };

  const formatDate = (dateString) => {
    const options = {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
    setSortOrderDropdownOpen(false);
  };

  const toggleSortOrderDropdown = () => {
    setSortOrderDropdownOpen(!sortOrderDropdownOpen);
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const filteredProducts = Array.isArray(retailerProducts)
    ? retailerProducts.filter((productItem) =>
        productItem?.product?.productName
          ?.toLowerCase()
          ?.includes(searchTerm.toLowerCase())
      )
    : [];

  const currentItems = filteredProducts.slice(
    indexOfFirstItem,
    indexOfLastItem
  );


  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleToggleChange = async (productId, isChecked) => {
    try {
      await axios.post(
        `${BASE_URL}/set-product-isActive/${productId}`,
        {
          isChecked: isChecked,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

    } catch (error) {
      console.error("Error in request:", error);
    }
  };

  const handleBrandToggleChange = async (brandId, userId, isActive) => {
    try {
      const response = await axios.post(
        `${BASE_URL}/set-brandwise-products-isActive/${brandId}/${userId}`,
        {
          isActive: isActive,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

    } catch (error) {
      console.error("Error in request:", error);
    }
  };

  const handleEditPopup = () => {
    setPopup(!popup);
  };

  const isAnyTrue = (arr) => arr.some((val) => val === true);

  const getDefaultCheckedValue = (brandName) => {
    const brandIsActiveArray = uniqueSubscribedBrands.brandIsActive[brandName];
    if (brandIsActiveArray) {
      return isAnyTrue(brandIsActiveArray);
    }
    return false;
  };

  const getBrandArrayLengths = (brandIsActive) => {
    if (!brandIsActive || typeof brandIsActive !== "object") {
      console.warn("Invalid input for getBrandArrayLengths:", brandIsActive);
      return {};
    }

    return Object.entries(brandIsActive).reduce(
      (acc, [brandName, activeArray]) => {
        acc[brandName] = Array.isArray(activeArray) ? activeArray.length : 0;
        return acc;
      },
      {}
    );
  };

  const brandIsActive = uniqueSubscribedBrands.brandIsActive || {};


  const brandArrayLengths = getBrandArrayLengths(brandIsActive);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Retailer's Product</h2>
      <div className="bg-white rounded-lg shadow-lg p-8 mx-2 my-6">
        <div className="flex flex-col sm:flex-row sm:justify-between mb-2">
          <div className="relative flex items-center mb-2 sm:mb-0">
            <div className="bg-gray-200 flex items-center gap-4 rounded-lg p-1 px-4">
              <button
                className=" hover:text-gray-500 flex items-center gap-1 rounded-xl focus:outline-none"
                onClick={toggleDropdown}
              >
                <FaSort className="text-xl" />
                <span className="text-lg font-semibold">Sort</span>
              </button>
              <span className="text-2xl">|</span>
              <button
                onClick={() => {
                  handleEditPopup();
                  fetchUniqueBrand();
                }}
                className="font-semibold text-lg hover:text-gray-500 rounded-l-full"
              >
                Edit
              </button>
            </div>
            {popup && (
              <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex justify-center items-center z-50">
                <div className="bg-white h-3/8 p-4 rounded-lg shadow-lg w-11/12 sm:w-3/4 md:w-2/3 lg:w-1/2 xl:w-1/3">
                  <div className="mt-1 flex items-center justify-between bg-slate-700 text-white font-semibold py-1 px-3 rounded-md w-full">
                    <span>Edit Retailer | Products</span>
                    <button
                      onClick={handleEditPopup}
                      className="hover:bg-gray-500 text-white font-bold py-1.5 px-1.5 rounded-3xl"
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
                  <div>
                    {uniqueSubscribedBrands.uniqueProducts &&
                    uniqueSubscribedBrands.uniqueProducts.length > 0 ? (
                      uniqueSubscribedBrands.uniqueProducts.map(
                        (product, index) => {
                          const brandName =
                            product.properties?.brand?.brandName;
                          const brandCount =
                            brandArrayLengths[brandName] || "NA";

                          return (
                            <div
                              className="flex justify-between hover:bg-gray-200 items-center bg-gray-100 rounded-lg mt-2 p-2"
                              key={index}
                            >
                              <h1 className="font-semibold flex items-center gap-2">
                                <img
                                  className="w-10 h-10 rounded-full"
                                  src={`${BASE_URL}/${product.properties.brand.brandImage}`}
                                  alt={brandName}
                                />
                                {brandName}
                                <span className="text-gray-500">
                                  ({brandCount})
                                </span>
                              </h1>
                              <Toggle
                                defaultChecked={getDefaultCheckedValue(
                                  brandName
                                )}
                                icons={false}
                                onChange={(event) =>
                                  handleBrandToggleChange(
                                    product.properties.brand._id,
                                    product.user,
                                    event.target.checked
                                  )
                                }
                              />
                            </div>
                          );
                        }
                      )
                    ) : (
                      <div className="text-center text-gray-500 p-4">
                        No data available
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
            {dropdownOpen && (
              <div className="absolute bg-white shadow-md rounded-md mt-2 py-1 w-48 z-10 left-0 sm:left-auto sm:right-0 top-full">
                <div
                  className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                  onClick={() => handleSortByChange("ProductName")}
                >
                  Product Name
                </div>

                <div
                  className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                  onClick={() => handleSortByChange("Date")}
                >
                  Date
                </div>
                <div
                  className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                  onClick={() => handleSortByChange("Quantity")}
                >
                  Quantity
                </div>
                <div
                  className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                  onClick={() => handleSortByChange("Price")}
                >
                  Price
                </div>
                <div
                  className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                  onClick={() => handleSortByChange("Default")}
                >
                  Default
                </div>
              </div>
            )}
            {sortOrderDropdownOpen && (
              <div className="absolute bg-white shadow-md rounded-md mt-2 py-1 w-48 z-10 left-0 sm:left-auto sm:right-0 top-full">
                {sortBy === "ProductName" && (
                  <>
                    <div
                      className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                      onClick={() => handleSortOrderChange("asc")}
                    >
                      A-Z
                    </div>
                    <div
                      className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                      onClick={() => handleSortOrderChange("desc")}
                    >
                      Z-A
                    </div>
                  </>
                )}
                {(sortBy === "Price" || sortBy === "Quantity") && (
                  <>
                    <div
                      className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                      onClick={() => handleSortOrderChange("desc")}
                    >
                      High to Low
                    </div>
                    <div
                      className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                      onClick={() => handleSortOrderChange("asc")}
                    >
                      Low to High
                    </div>
                  </>
                )}
                {sortBy === "Date" && (
                  <>
                    <div
                      className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                      onClick={() => handleSortOrderChange("asc")}
                    >
                      Oldest to Newest
                    </div>
                    <div
                      className="hover:bg-gray-200 px-4 py-2 cursor-pointer"
                      onClick={() => handleSortOrderChange("desc")}
                    >
                      Newest to Oldest
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2 items-center  w-full sm:w-auto">
            <div>
              <input
                type="text"
                placeholder="Search by Product Name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border border-gray-300 rounded-l-full px-4 py-2 focus:outline-none w-full sm:w-auto mb-2 sm:mb-0"
              />
              <button
                onClick={() => {}}
                className="ml-1 bg-slate-600 text-white rounded-r-full px-4 py-2 focus:outline-none hover:bg-slate-400 w-full sm:w-auto"
              >
                Search
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto  rounded-sm">
          <table className="min-w-full bg-white border border-gray-300 rounded-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="py-2 px-4 border-b">Product Name</th>
                <th className="py-2 px-4 border-b">Brand</th>
                <th className="py-2 px-4 border-b">Price</th>
                <th className="py-2 px-4 border-b">Quantity</th>
                <th className="py-2 px-4 border-b">Date</th>
                <th className="py-2 px-4 border-b">Status</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="py-4 px-6 text-center text-gray-500"
                  >
                    No data available
                  </td>
                </tr>
              ) : (
                currentItems.map((productItem) => (
                  <tr key={productItem._id} className="hover:bg-gray-50">
                    <td className="py-2 px-4 border-b text-center">
                      {productItem.product.productName}
                    </td>
                    <td className="py-2 px-4 border-b text-center">
                      {productItem.properties?.brand?.brandName || "NA"}
                    </td>
                    <td className="py-2 px-4 border-b text-center">
                      <b>₹</b>
                      {productItem.price}
                    </td>
                    <td className="py-2 px-4 border-b text-center">
                      {productItem.quantity}
                    </td>
                    <td className="py-2 px-4 border-b text-center">
                      {formatDate(productItem.date)}
                    </td>
                    <td className="py-2 px-4 border-b text-center">
                      <Toggle
                        defaultChecked={productItem.isActive}
                        icons={false}
                        onChange={(event) =>
                          handleToggleChange(
                            productItem._id,
                            event.target.checked
                          )
                        }
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6 mt-8">
          <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                {retailerProducts.length > 0 ? (
                  <>
                    Showing{" "}
                    <span className="font-medium">{indexOfFirstItem + 1}</span>{" "}
                    to{" "}
                    <span className="font-medium">
                      {Math.min(indexOfLastItem, retailerProducts.length)}
                    </span>{" "}
                    of{" "}
                    <span className="font-medium">
                      {retailerProducts.length}
                    </span>{" "}
                    results
                  </>
                ) : (
                  <>No results found</>
                )}
              </p>
            </div>
            <div>
              <nav
                className="isolate inline-flex -space-x-px rounded-md shadow-sm"
                aria-label="Pagination"
              >
                <button
                  onClick={() => {
                    if (currentPage > 1 && retailerProducts.length > 0) {
                      paginate(currentPage - 1);
                    }
                  }}
                  className={`relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 ${
                    currentPage === 1 || retailerProducts.length === 0
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                >
                  <span className="sr-only">Previous</span>
                  <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
                </button>
                {Array.from(
                  {
                    length: Math.ceil(retailerProducts.length / itemsPerPage),
                  },
                  (_, index) => (
                    <button
                      key={index}
                      onClick={() => paginate(index + 1)}
                      className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 ${
                        currentPage === index + 1
                          ? "bg-indigo-600 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                          : ""
                      }`}
                    >
                      {index + 1}
                    </button>
                  )
                )}
                <button
                  onClick={() => {
                    if (
                      indexOfLastItem < retailerProducts.length &&
                      retailerProducts.length > 0
                    ) {
                      paginate(currentPage + 1);
                    }
                  }}
                  className={`relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 ${
                    indexOfLastItem >= retailerProducts.length ||
                    retailerProducts.length === 0
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                >
                  <span className="sr-only">Next</span>
                  <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
                </button>
              </nav>
            </div>
          </div>

          <div className="flex flex-1 justify-between sm:hidden">
            <button
              onClick={() => {
                if (currentPage > 1 && retailerProducts.length > 0) {
                  paginate(currentPage - 1);
                }
              }}
              className={`relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 ${
                currentPage === 1 || retailerProducts.length === 0
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
              Previous
            </button>
            <button
              onClick={() => {
                if (
                  indexOfLastItem < retailerProducts.length &&
                  retailerProducts.length > 0
                ) {
                  paginate(currentPage + 1);
                }
              }}
              className={`relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 ${
                indexOfLastItem >= retailerProducts.length ||
                retailerProducts.length === 0
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              Next
              <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewRetailerProducts;
