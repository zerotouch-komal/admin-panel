import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const RetailerBannerDetails = () => {
  const { offerId } = useParams();
  const [bannerDetails, setBannerDetails] = useState({});
  const { retailerBannerForCustomerData, filterdProducts } = bannerDetails;

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/fetch-retailer-bannerwise-products/${offerId}`
        );
        setBannerDetails(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchDetails();
  }, [offerId]);

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        RETAILER'S BANNER DETAILS
      </h2>
      <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:mx-8 max-sm:mx-2 my-4 shadow-lg p-6">
        {retailerBannerForCustomerData && (
          <div>
            {/* Display Brand Information if Available */}
            {retailerBannerForCustomerData.isBrand && retailerBannerForCustomerData.brandId && (
              <div className="flex items-center mb-4">
                <img
                  src={`${BASE_URL}/${retailerBannerForCustomerData.brandId.brandImage}`}
                  alt={retailerBannerForCustomerData.brandId.brandName}
                  className="w-16 h-16 object-cover mr-4"
                />
                <div>
                  <h3 className="text-lg font-semibold">
                    {retailerBannerForCustomerData.brandId.brandName}
                  </h3>
                  <p>Status: {retailerBannerForCustomerData.status}</p>
                </div>
              </div>
            )}

            {/* Display Subcategory Information if Available */}
            {!retailerBannerForCustomerData.isBrand &&
              retailerBannerForCustomerData.subCategoryId && (
                <div className="flex items-center mb-4">
                  <img
                    src={`${BASE_URL}/${retailerBannerForCustomerData.subCategoryId.subCategoryImage}`}
                    alt={retailerBannerForCustomerData.subCategoryId.subCategoryName}
                    className="w-16 h-16 object-cover mr-4"
                  />
                  <div>
                    <h3 className="text-lg font-semibold">
                      {retailerBannerForCustomerData.subCategoryId.subCategoryName}
                    </h3>
                    <p>Status: {retailerBannerForCustomerData.status}</p>
                  </div>
                </div>
              )}
          </div>
        )}
      </div>

      {/* Display Filtered Products in a Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-6">
        {filterdProducts &&
          filterdProducts.map((product) => (
            <div key={product._id} className="bg-white shadow-lg rounded-lg p-4">
              <img
                src={`${BASE_URL}/${product.variants.thumbnail}`}
                alt={product.product.productName}
                className="w-full h-32 object-cover mb-4 rounded"
              />
              <h3 className="text-lg font-semibold mb-2">{product.product.productName}</h3>
              <p className="text-sm text-gray-600">
                {product.variants.variantFields.Color}, {product.variants.variantFields.RAM},{" "}
                {product.variants.variantFields["Internal Storage"]}
              </p>
              <p className="text-md font-bold mt-2">₹{product.price}</p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default RetailerBannerDetails;
