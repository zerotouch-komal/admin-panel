import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import { fetchBrands } from "../../utilities/Utilities";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const Navigator = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState("");
  const [subcategories, setSubCategories] = useState([]);
  const [selectedSubCat, setSelectedSubCat] = useState("");
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        if (!BASE_URL) {
          throw new Error("BASE_URL is not defined");
        }

        const response = await axios.get(
          `${BASE_URL}/categories-for-adding-model`
        );
        
        if (response.data && Array.isArray(response.data)) {
          setCategories(response.data);
        } else {
          setCategories([]);
        }
      } catch (error) {
        console.error("Error Fetching categories: ", error);
        setError("Failed to load categories. Please try again.");
        setCategories([]);
      } finally {
        setIsLoading(false);
      }
    };

    const fetchBrandData = async () => {
      try {
        const brands = await fetchBrands();
        setBrands(Array.isArray(brands) ? brands : []);
      } catch (error) {
        console.error("Error Fetching brands: ", error);
        setError("Failed to load brands. Please try again.");
        setBrands([]);
      }
    };

    fetchBrandData();
    fetchCategories();
  }, []);

  useEffect(() => {
    if (!selectedCat) {
      setSubCategories([]);
      setSelectedSubCat("");
      return;
    }

    const fetchSubCategories = async () => {
      try {
        setError(null);
        
        if (!BASE_URL) {
          throw new Error("BASE_URL is not defined");
        }

        const response = await axios.get(
          `${BASE_URL}/find-subcategories-according-category/${selectedCat}`
        );
        
        if (response.data && Array.isArray(response.data)) {
          setSubCategories(response.data);
        } else {
          setSubCategories([]);
        }
      } catch (error) {
        console.error("Error Fetching subcategories: ", error);
        setError("Failed to load subcategories. Please try again.");
        setSubCategories([]);
      }
    };

    fetchSubCategories();
  }, [selectedCat]);

  const toModel = () => {
    try {
      navigate(`/models`, { 
        state: { selectedCat, selectedSubCat, selectedBrand } 
      });
    } catch (error) {
      console.error("Navigation error:", error);
      setError("Failed to navigate to models page. Please try again.");
    }
  };

  const handleRetry = () => {
    setError(null);
    setIsLoading(false);
    window.location.reload();
  };

  // Error state handling
  if (error) {
    return (
      <div>
        <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
          NAVIGATE TO MODELS
        </h2>
        <div className="bg-gray-200 rounded-xl md:mx-4 lg:mx-6 max-xl:8 my-4 max-sm:mx-2 shadow-lg p-6">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  Something went wrong
                </h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                </div>
                <div className="mt-4">
                  <div className="-mx-2 -my-1.5 flex">
                    <button
                      onClick={handleRetry}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 text-sm font-medium"
                    >
                      Try Again
                    </button>
                    <button
                      onClick={() => navigate('/')}
                      className="ml-3 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 text-sm font-medium"
                    >
                      Go Home
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Loading state handling
  if (isLoading && categories.length === 0) {
    return (
      <div>
        <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
          NAVIGATE TO MODELS
        </h2>
        <div className="bg-gray-200 rounded-xl md:mx-4 lg:mx-6 max-xl:8 my-4 max-sm:mx-2 shadow-lg p-6">
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
            <div className="mt-4 text-gray-500">Loading categories...</div>
          </div>
        </div>
      </div>
    );
  }

  // Main component render with error protection
  try {
    return (
      <div>
        <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
          NAVIGATE TO MODELS
        </h2>
        <div className="bg-gray-200 rounded-xl md:mx-4 lg:mx-6 max-xl:8 my-4 max-sm:mx-2 shadow-lg p-6">
          <div className="p-2">
            <div className="w-full shadow-lg p-4 py-8 border rounded-2xl bg-white grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <h2 className="text-md font-medium text-md sm:text-lg">
                  Select Category
                </h2>
                <select
                  value={selectedCat}
                  onChange={(e) => {
                    try {
                      setSelectedCat(e.target.value);
                      setSelectedSubCat("");
                    } catch (error) {
                      console.error("Error selecting category:", error);
                      setError("Failed to select category.");
                    }
                  }}
                  className="border p-2 border-gray-300 outline-none rounded-lg"
                >
                  <option value="">Select category</option>
                  {Array.isArray(categories) && categories.map((category) => (
                    <option 
                      key={category?._id || `category-${Math.random()}`} 
                      value={category?._id || ''}
                    >
                      {category?.categoryName || 'Unknown Category'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2 w-full sm:w-auto max-w-full sm:max-w-md lg:max-w-xs">
                <h2 className="text-md font-medium text-md sm:text-lg">
                  Select Sub-Category
                </h2>
                <select
                  value={selectedSubCat}
                  onChange={(e) => {
                    try {
                      setSelectedSubCat(e.target.value);
                    } catch (error) {
                      console.error("Error selecting subcategory:", error);
                      setError("Failed to select subcategory.");
                    }
                  }}
                  className="border p-2 border-gray-300 outline-none rounded-lg"
                  disabled={!selectedCat}
                >
                  {!selectedCat ? (
                    <option disabled value="">
                      Please select a category first
                    </option>
                  ) : subcategories.length === 0 ? (
                    <option disabled value="">
                      No Subcategories Found
                    </option>
                  ) : (
                    <>
                      <option value="">
                        Select sub-category
                      </option>
                      {Array.isArray(subcategories) && subcategories.map((subcategory) => (
                        <option 
                          key={subcategory?._id || `subcategory-${Math.random()}`} 
                          value={subcategory?._id || ''}
                        >
                          {subcategory?.subCategoryName || 'Unknown Subcategory'}
                        </option>
                      ))}
                    </>
                  )}
                </select>
              </div>

              <div className="flex flex-col gap-2 w-full">
                <h2 className="text-md font-medium text-md sm:text-lg">
                  Select Brand
                </h2>
                <select
                  value={selectedBrand}
                  onChange={(e) => {
                    try {
                      setSelectedBrand(e.target.value);
                    } catch (error) {
                      console.error("Error selecting brand:", error);
                      setError("Failed to select brand.");
                    }
                  }}
                  className="border p-2 border-gray-300 outline-none rounded-lg"
                >
                  {brands.length === 0 ? (
                    <option disabled value="">
                      No Brands Found
                    </option>
                  ) : (
                    <>
                      <option value="">
                        Select brand
                      </option>
                      {Array.isArray(brands) && brands.map((brand) => (
                        <option 
                          key={brand?._id || `brand-${Math.random()}`} 
                          value={brand?._id || ''}
                        >
                          {brand?.brandName || 'Unknown Brand'}
                        </option>
                      ))}
                    </>
                  )}
                </select>
              </div>
            </div>

            <div>
              <button
                onClick={toModel}
                disabled={isLoading}
                className="flex items-center justify-start text-white bg-green-500 w-full py-2 px-4 rounded-3xl mt-4 hover:bg-green-600 relative disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                <h1 className="flex items-center gap-2 transition-transform duration-300 ease-in-out transform w-full hover:translate-x-1/2">
                  {isLoading ? 'Loading...' : 'Go'}
                  {!isLoading && <FaArrowRightLong />}
                </h1>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (renderError) {
    console.error('Render error:', renderError);
    return (
      <div>
        <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
          NAVIGATE TO MODELS
        </h2>
        <div className="bg-gray-200 rounded-xl md:mx-4 lg:mx-6 max-xl:8 my-4 max-sm:mx-2 shadow-lg p-6">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded text-center">
            <h3 className="text-lg font-semibold mb-2">Unable to Load Navigator</h3>
            <p className="mb-4">There was an error rendering this component. Please refresh the page.</p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Refresh Page
            </button>
          </div>
        </div>
      </div>
    );
  }
};

export default Navigator;
