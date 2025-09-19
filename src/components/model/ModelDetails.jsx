import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Toggle from "react-toggle";
import { toast } from "react-toastify";
import { MdOutlineLibraryAdd } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import VariantCard from "./model-components/VariantCard";
import AvailableInAndEnquiries from "./model-components/AvailableInAndEnquiries";
import VideoLinkAndThumbnail from "./UpdateVideoLinkAndThumbnail";
const BASE_URL = import.meta.env.VITE_BASE_URL;

const ModelDetails = () => {
  const { variantId } = useParams();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [threeDModelLink, setThreeDModelLink] = useState("");
  const prodcutType = product.product?.type;
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/model/${variantId}`);
        setProduct(response.data[0]);
        setThreeDModelLink(response.data[0]?.variants?.model3DLink || "");
        setLoading(false);
      } catch (error) {
        console.error("Error Fetching Product data: ", error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [variantId]);

  const submit = () => {
    const upload3Dmodel = async () => {
      try {
        if (threeDModelLink === "") {
          return toast.error("Please fill the Link of 3D model!", {
            position: "top-right",
            autoClose: 5000,
          });
        }

        await axios.post(
          `${BASE_URL}/set-3D-model/${variantId}`,
          { threeDModelLink },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        setProduct((prevProduct) => ({
          ...prevProduct,
          variants: {
            ...prevProduct.variants,
            model3DLink: threeDModelLink,
          },
        }));

        toast.success("3D-model link added successfully!", {
          position: "bottom-right",
          autoClose: 5000,
        });
      } catch (error) {
        console.error("Error submitting data:", error);
        toast.error("Failed to add 3D-model link!", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }
    };
    upload3Dmodel();
  };

  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef(null);

  const handleModel3DLinkInputChange = (event) => {
    setThreeDModelLink(event.target.value);
  };

  const handleModel3DLinkEdit = () => {
    setIsEditing(true);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleInputBlur = () => {
    setIsEditing(false);
  };

  const [isActive, setIsActive] = useState(product.isActive);

  useEffect(() => {
    if (product.isActive !== undefined) {
      setIsActive(product.isActive);
    }
  }, [product.isActive]);

  const handleMainModelIsActive = (isActive, variantId) => {
    const setMainModelIsActive = async () => {
      try {
        const response = await axios.post(
          `${BASE_URL}/set-model-isActive/${variantId}`,
          { isActive: isActive },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
      } catch (error) {
        console.error("Error submitting data:", error);
      }
    };
    setMainModelIsActive();
  };

  const handleChange = (event) => {
    const newValue = event.target.checked;
    setIsActive(newValue);
    handleMainModelIsActive(newValue, variantId);
  };

  // Handle add-variant / update-model / update-thumbnail/video

  const handleAddVariant = (variantId, productName) => {
    navigate(`/add-variant/${variantId}`, { state: { productName } });
  };

  // const handleFilter = () => {
  //   navigate(`/filter/${prodcutType}`);
  // };

  const handleUpdateModel = (variantId) => {
    navigate(`/update-model/${variantId}`);
  };

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        PRODUCT DETAILS
      </h2>
      <div className="bg-white rounded-lg mx-2 md:mx-4 lg:mx-6 my-4 shadow-lg p-6">
        <h1 className=" border rounded-lg p-2 py-4 mb-4 font-semibold ">
          {product?.product?.productName || "Not Available"}
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-100 p-4 md:p-6 rounded-lg mb-4 md:mb-8">
            <h1 className="w-full text-start mb-2 p-2 md:p-3 text-gray-500 font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              UPDATE MODEL VIDEO LINK/THUMBNAIL
            </h1>
            <VideoLinkAndThumbnail variantId={variantId} />
          </div>

          <div className="bg-gray-100 p-4 md:p-6 rounded-lg mb-4 md:mb-8">
            <h1 className="w-full text-start mb-2 p-2 md:p-3 text-gray-500 font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              Add/Update Model Details
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 mt-4 gap-4 md:gap-6 m-2">
              <div className="w-full shadow-lg p-4 md:p-8 border rounded-2xl bg-white">
                <label className="block text-gray-700 font-semibold">
                  Main Model Active/Inactive
                </label>
                <Toggle
                  checked={isActive}
                  icons={false}
                  onChange={handleChange}
                  className="mt-4 md:mt-6"
                />
              </div>
              <div className="w-full shadow-lg p-4 md:p-8 border rounded-2xl bg-white">
                <button
                  onClick={() => handleUpdateModel(product._id)}
                  className="flex items-center font-semibold text-gray-500 border shadow-md hover:shadow hover:bg-gray-100 p-1 px-3 rounded-full"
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
                      d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                    />
                  </svg>
                  Model
                </button>
              </div>
            </div>
            <div className="mt-4 md:mt-6">
              <div className="w-full shadow-lg p-4 md:p-8 border rounded-2xl bg-white">
                <div className="flex flex-col gap-2 mb-4 items-start">
                  <div className="w-full flex items-center  gap-2 text-gray-700 font-semibold">
                    <h2>Set 3D Model Link</h2>
                    {product.variants?.model3DLink && (
                    <button
                      className="border text-gray-500 rounded-full hover:text-gray-700 hover:shadow-lg px-4 text-black py-1"
                      onClick={() =>
                        window.open(`${product.variants?.model3DLink}`, "_blank")
                      }
                    >
                      View
                    </button>
                    )}
                  </div>
                  <div className="flex flex-col md:flex-row items-center w-full">
                    {isEditing || !product.variants?.model3DLink ? (
                      <input
                        ref={inputRef}
                        type="text"
                        onChange={handleModel3DLinkInputChange}
                        onBlur={handleInputBlur}
                        value={threeDModelLink}
                        className="w-full border border-gray-500 mt-2 md:mt-0 outline-none p-2 font-normal rounded-full transition-all duration-300 text-ellipsis overflow-hidden whitespace-nowrap"
                      />
                    ) : (
                      <div className="w-full border border-gray-500 mt-2 md:mt-0 p-2 font-normal rounded-full bg-gray-100 transition-all duration-300 overflow-hidden whitespace-nowrap">
                        {product.variants.model3DLink}
                      </div>
                    )}
                    {product.variants?.model3DLink && (
                      <div className="mt-2 md:mt-0 bg-gray-300 md:ml-2 hover:bg-gray-400 text-gray-800 font-bold py-2 px-2 rounded-full inline-flex items-center w-full md:w-auto justify-center md:justify-start transition-all duration-300">
                        <svg
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                          className="w-6 h-6 cursor-pointer"
                          onClick={handleModel3DLinkEdit}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  onClick={submit}
                  className="w-full bg-green-800 text-white font-bold p-2 rounded-3xl hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 p-6 rounded-lg mb-4">
          <div className="flex flex-col sm:flex-row sm:justify-between w-full items-center text-start mb-4 p-3 text-gray-500 font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <h1 className="mb-4 sm:mb-0">Variants</h1>
            <div className="flex flex-wrap gap-4">
              {/* <button
                onClick={() => handleFilter()}
                className="flex items-center text-gray-700 border border-gray-800 bg-gray-100 hover:bg-white p-1 px-3 rounded-full"
              >
                <MdOutlineLibraryAdd /> <span className="ml-1">Filter</span>
              </button> */}

              <button
                onClick={() =>
                  handleAddVariant(variantId, product.product.productName)
                }
                className="flex items-center text-gray-700 border border-gray-800 bg-gray-100 hover:bg-white p-1 px-3 rounded-full"
              >
                <MdOutlineLibraryAdd /> <span className="ml-1">Variant</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 ">
            {loading ? (
              <p>Loading product details...</p>
            ) : product ? (
              product.variants.variants.map((variant) => (
                <VariantCard
                  key={variant._id}
                  mainVariantId={product.variants._id}
                  variant={variant}
                  productName={product.product.productName}
                  type={product.product.type}
                />
              ))
            ) : (
              <p>No product details available.</p>
            )}
          </div>
        </div>
        <AvailableInAndEnquiries variantId={variantId} />
      </div>
    </div>
  );
};

<VariantCard />;

export default ModelDetails;
