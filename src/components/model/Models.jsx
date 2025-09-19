import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaSort, FaEllipsisV } from "react-icons/fa";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import { useLocation } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const Models = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [openedDropdown, setOpenedDropdown] = useState(null);
  const [isActive, setIsActive] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 24;

  const location = useLocation();
  const brandId =
    location.state?.brandId || location.state?.selectedBrand || "";
  const category = location.state?.selectedCat ?? "";
  const subcategory = location.state?.selectedSubCat ?? "";

  const navigate = useNavigate();

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  useEffect(() => {
    const fetchModels = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/models`);
        setProducts(response.data);
      } catch (error) {
        console.error("Error Fetching Model data: ", error);
      }
    };
    fetchModels();
  }, []);

  const toggleVariantDropdown = (productId) => {
    setOpenedDropdown(openedDropdown === productId ? null : productId);
  };

  const handleSortOptionChange = (option) => {
    setSortOption(option);
    setShowSortDropdown(false);
  };

  const toggleSortDropdown = () => {
    setShowSortDropdown(!showSortDropdown);
  };

  const handleProductClick = (variantId) => {
    navigate(`/model/${variantId}`);
  };

  const handleAddVariant = (variantId, productName) => {
    navigate(`/add-variant/${variantId}`, { state: { productName } });
  };

  const handleUpdateModel = (ModelId) => {
    navigate(`/update-model/${ModelId}`);
  };

  const filteredProducts = products.filter(
    (product) =>
      (brandId === "" || product.properties.brand === brandId) &&
      (category === "" || product.properties.category === category) &&
      (subcategory === "" || product.properties.subcategory === subcategory) &&
      product.product &&
      product.product.productName &&
      product.product.productName
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) &&
      product.isActive === isActive
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const dateA = a.date ? new Date(a.date) : new Date();
    const dateB = b.date ? new Date(b.date) : new Date();

    switch (sortOption) {
      case "NewestToOldest":
        return dateB - dateA;
      case "OldestToNewest":
        return dateA - dateB;
      case "Alphabetical":
        return (a.product?.productName || "").localeCompare(
          b.product?.productName || ""
        );
      case "ReverseAlphabetical":
        return (b.product?.productName || "").localeCompare(
          a.product?.productName || ""
        );
      default:
        return 0;
    }
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handlePageInput = (e) => {
    if (e.key === "Enter") {
      const page = Number(e.target.value);
      if (page >= 1 && page <= totalPages) {
        setCurrentPage(page);
      }
    }
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }

    const minVisiblePages = 7;
    let startPage, endPage;

    if (totalPages <= minVisiblePages) {
      startPage = 1;
      endPage = totalPages;
    } else {
      const leftOffset = Math.floor(minVisiblePages / 2);
      const rightOffset = minVisiblePages - leftOffset - 1;

      if (currentPage <= leftOffset) {
        startPage = 1;
        endPage = minVisiblePages;
      } else if (currentPage + rightOffset >= totalPages) {
        endPage = totalPages;
        startPage = totalPages - minVisiblePages + 1;
      } else {
        startPage = currentPage - leftOffset;
        endPage = currentPage + rightOffset;
      }
    }

    return pageNumbers.map((number) => {
      if (number >= startPage && number <= endPage) {
        return (
          <button
            key={number}
            onClick={() => paginate(number)}
            className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
              currentPage === number
                ? "bg-indigo-600 text-white z-10"
                : "text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
            }`}
          >
            {number}
          </button>
        );
      }
      return null;
    });
  };

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        MODELS
      </h2>
      <div className="bg-white rounded-xl md:mx-4 lg:mx-6 max-xl:8 max-sm:mx-2 my-4 shadow-lg p-6">
        <div className="flex flex-col sm:flex-row justify-between w-full sm:w-auto mb-4 gap-4">
          <div className="relative w-full flex items-center gap-8 mb-4 sm:mb-0 bg-gray-200 p-1 rounded-full px-4">
            <h2 className="text-lg font-semibold">Sort</h2>
            <button className="mt-1 sm:mt-0" onClick={toggleSortDropdown}>
              <FaSort className="text-2xl text-cyan-600" />
            </button>
            {showSortDropdown && (
              <>
                <div
                  className="fixed inset-0 bg-slate-900 bg-opacity-50 z-10"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenedDropdown(null);
                  }}
                ></div>
                <div className="absolute bg-white border border-gray-400 shadow-2xl rounded-md mt-2 py-1 w-48 z-50 right-0  sm:left-36 sm:right-0 top-6 sm:top-0 left-0">
                  <div
                    className="hover:bg-gray-400  font-semibold px-4 py-2 cursor-pointer border-b border-gray-400"
                    onClick={(e) => {
                      handleSortOptionChange("default");
                    }}
                  >
                    Default
                  </div>
                  <div
                    className="hover:bg-gray-400 px-4 font-semibold py-2 cursor-pointer border-b border-gray-400"
                    onClick={() => handleSortOptionChange("NewestToOldest")}
                  >
                    Newest to Oldest
                  </div>
                  <div
                    className="hover:bg-gray-400 px-4 font-semibold py-2 cursor-pointer border-b border-gray-400"
                    onClick={() => handleSortOptionChange("OldestToNewest")}
                  >
                    Oldest to Newest
                  </div>
                  <div
                    className="hover:bg-gray-400 px-4 font-semibold py-2 cursor-pointer border-b border-gray-400"
                    onClick={() => handleSortOptionChange("Alphabetical")}
                  >
                    A-Z
                  </div>
                  <div
                    className="hover:bg-gray-400 font-semibold px-4 py-2 cursor-pointer"
                    onClick={() =>
                      handleSortOptionChange("ReverseAlphabetical")
                    }
                  >
                    Z-A
                  </div>
                </div>
              </>
            )}
            <div className="flex gap-2 bg-gray-100 p-1 rounded-full w-fit">
              <button
                onClick={() => setIsActive(true)}
                className={`px-4 py-1 rounded-full font-semibold transition-all text-sm duration-200 ${
                  isActive ? "bg-green-600 text-white" : "text-green-600"
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setIsActive(false)}
                className={`px-4 py-1 rounded-full font-semibold transition-all  text-sm duration-200 ${
                  !isActive ? "bg-red-600 text-white" : "text-red-600"
                }`}
              >
                Inactive
              </button>
            </div>
          </div>

          <div className="flex w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search by Product"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded-l-full px-4 py-2 focus:outline-none w-full sm:w-auto text-md"
            />
            <button
              onClick={() => {}}
              className="bg-slate-600 text-white rounded-r-full px-4 py-2 ml-1 focus:outline-none hover:bg-slate-400 w-full sm:w-auto"
            >
              Search
            </button>
          </div>
        </div>

        <div>
          {currentItems.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {currentItems.map(
                (product, index) =>
                  (brandId === "" || product.properties.brand === brandId) && (
                    <div
                      key={index}
                      className="relative bg-white rounded-2xl border border-slate-300 shadow-lg hover:shadow-xl transition-shadow duration-300 p-2"
                    >
                      <button
                        className="absolute top-1 right-1 p-2 rounded-full hover:bg-gray-200 hover:shadow-lg focus:outline-none"
                        style={{ backdropFilter: "blur(10px)" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleVariantDropdown(product._id);
                        }}
                      >
                        <FaEllipsisV className="text-lg text-gray-600 hover:text-blue-900" />
                      </button>

                      {openedDropdown === product._id && (
                        <>
                          <div
                            className="fixed inset-0 bg-slate-900 bg-opacity-50 z-10"
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenedDropdown(null);
                            }}
                          ></div>

                          <div className="absolute bg-gray-100 shadow-2xl border rounded-lg mt-2 py-1 w-full right-10 top-0 z-20">
                            <div
                              className="text-center py-1 cursor-pointer border-b hover:bg-gray-300"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAddVariant(
                                  product.variants,
                                  product.product.productName
                                );
                              }}
                            >
                              <span className="text-xs font-semibold w-full">
                                Add Variant
                              </span>
                            </div>
                            <div
                              className="text-center py-1 cursor-pointer hover:bg-gray-300 border-b"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleUpdateModel(product._id);
                              }}
                            >
                              <span className="text-xs font-semibold w-full">
                                Update Model
                              </span>
                            </div>
                          </div>
                        </>
                      )}

                      <div onClick={() => handleProductClick(product.variants)}>
                        <div className="h-28 p-1">
                          <img
                            src={`${BASE_URL}/${product.thumbnail}`}
                            alt={product.product?.productName}
                            className="w-full h-full object-contain rounded-lg py-2 cursor-pointer"
                          />
                        </div>
                        <div className="p-2 relative group">
                          <h3
                            className={`text-xs font-semibold ${
                              product.isActive ? "bg-green-200" : "bg-red-200"
                            } rounded p-1 text-center overflow-hidden text-ellipsis whitespace-nowrap max-w-full`}
                          >
                            {product.product?.productName.length > 30
                              ? `${product.product?.productName.substring(
                                  0,
                                  25
                                )}...`
                              : product.product?.productName}
                          </h3>
                          <span className="absolute bottom-10 left-0 right-0 mx-auto w-max max-w-xs border-1 p-2 text-xs bg-slate-100 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-normal text-center z-10">
                            {product.product?.productName}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
              )}
            </div>
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No models found.
            </p>
          )}
        </div>

        {/* Pagination UI */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center mt-4 gap-2">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                currentPage === 1
                  ? "text-gray-500"
                  : "text-gray-900 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
              }`}
            >
              <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            {renderPageNumbers()}
            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                currentPage === totalPages
                  ? "text-gray-500"
                  : "text-gray-900 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
              }`}
            >
              <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <div>
              <input
                type="number"
                min="1"
                max={totalPages}
                value={currentPage}
                onChange={(e) => setCurrentPage(Number(e.target.value))}
                onKeyDown={handlePageInput}
                className="w-14 text-center border border-gray-300 rounded-md"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Models;
