import React, { useState, useRef } from "react";
import axios from "axios";
import Toggle from "react-toggle";
import { toast } from "react-toastify";
import { Filter } from "../../variant/Filter";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const VariantCard = ({ mainVariantId, variant, productName, type }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const imageContainerRef = useRef(null);
  const [popup, setPopup] = useState(false);
  const [trashPopup, setTrashPopup] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);
  const [filterData, setFilterData] = useState({});
  
  const [formData, setFormData] = useState({
    thumbnail: null,
    photos: [],
    colorCode: variant.colorCode,
    filterColor: variant.filterColor,
    mrp: variant.mrp,
    mop: variant.mop,
    variantFields: { ...variant.variantFields },
  });
  const handleImageClick = (image) => {
    setSelectedImage(image);
  };

  const togglePopup = () => {
    setPopup(!popup);
  };

  const trashIconPopup = () => {
    setTrashPopup(!trashPopup);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name in formData.variantFields) {
      setFormData((prevData) => ({
        ...prevData,
        variantFields: {
          ...prevData.variantFields,
          [name]: value,
        },
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === "thumbnail") {
      setFormData((prevData) => ({
        ...prevData,
        thumbnail: files[0],
      }));
    }
  };

  const handleFileInputChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedImages((prevImages) => {
      const newImages = [...prevImages, ...files];
      setFormData((prevData) => ({
        ...prevData,
        photos: newImages,
      }));
      return newImages;
    });
  };

  const addImageInput = () => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.style.display = "none";
    fileInput.addEventListener("change", handleFileInputChange);
    document.body.appendChild(fileInput);
    fileInput.click();
    document.body.removeChild(fileInput);
  };

  const deleteImage = (index) => {
    setSelectedImages((prevImages) => {
      const newImages = prevImages.filter((_, i) => i !== index);
      setFormData((prevData) => ({
        ...prevData,
        photos: newImages,
      }));
      return newImages;
    });
  };

  const handleSubmit = async () => {
    
    const data = new FormData();
    if (formData.thumbnail) data.append("thumbnail", formData.thumbnail);
    formData.photos.forEach((photo) => data.append("photos", photo));
    data.append("colorCode", formData.colorCode);
    data.append("mrp", formData.mrp);
    data.append("mop", formData.mop);
    data.append("filterColor", formData.filterColor);
    Object.entries(formData.variantFields).forEach(([key, value]) => {
      data.append(key, value);
    });
    data.append("filter", JSON.stringify(filterData));
   

    try {
      await axios.post(
        `${BASE_URL}/update-variant/${mainVariantId}/${variant._id}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setPopup(false);
      toast.success("Variant updated successfully!", {
        position: "bottom-right",
        autoClose: 5000,
      });
    } catch (error) {
      console.error("Error updating variant:", error);
      toast.error("Failed to update variant!", {
        position: "bottom-right",
        autoClose: 5000,
      });
    }
  };

  const handleVariantIsActive = (
    isActive,
    mainVariantId,
    specificVariantId
  ) => {
    const setVariantIsActive = async () => {
      try {
        const response = await axios.post(
          `${BASE_URL}/set-variant-isActive/${mainVariantId}/${specificVariantId}`,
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
    setVariantIsActive();
  };

  const handleDeleteVariant = (mainVariantId, specificVariantId) => {
    const deleteVariant = async () => {
      try {
        const response = await axios.post(
          `${BASE_URL}/delete-variant/${mainVariantId}/${specificVariantId}`
        );
        setTrashPopup();
      } catch (error) {
        console.error("Error submitting data:", error);
      }
    };
    deleteVariant();
  };

  const handleSpecificationsChange = (newSpecs) => {
    setFilterData(newSpecs);
  };

  return (
    <>
      <div
        key={variant._id}
        className="border border-slate-300 rounded-2xl shadow-lg p-4"
      >
        <div className="flex items-center bg-white rounded-lg p-4 mb-4">
          <div
            className="flex flex-col overflow-hidden h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-white"
            ref={imageContainerRef}
          >
            {variant.photo.photoList.map((photo, index) => (
              <div
                key={index}
                className="border rounded-lg p-2 mb-1 cursor-pointer flex flex-wrap w-full sm:w-20 h-20"
                onClick={() => handleImageClick(photo)}
              >
                <img
                  src={`${BASE_URL}/${photo}`}
                  alt={`Photo ${index}`}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>

          <div className="flex border rounded-lg justify-center w-80 h-80 ml-2 p-2">
            <img
              src={`${BASE_URL}/${selectedImage || variant.thumbnail}`}
              alt={variant.variantFields.Color}
              className="object-contain w-full h-full rounded-lg"
            />
          </div>
        </div>

        <div className="text-start p-2 bg-slate-200 rounded-2xl pl-2 sm:pl-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2">
            <h3 className="text-lg text-gray-600 font-semibold rounded-lg text-center md:text-left w-full md:w-auto">
              {productName}
            </h3>
            <div className="flex gap-2 mb-3 sm:mb-0">
              <button
                onClick={togglePopup}
                className="bg-gray-300 hover:bg-gray-400 mb-3 sm:mb-0 text-gray-800 font-bold py-3 px-3 rounded-full inline-flex items-center w-full md:w-auto justify-center md:justify-start"
              >
                <svg
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                  />
                </svg>
              </button>
              {/* <button
                  type="button"
                  className="p-5 sm:p-4 bg-white text-red-500  rounded-full hover:shadow-xl shadow-lg hover:bg-slate-400 hover:text-red-600 "
                  onClick={() => trashIconPopup()}
                >
                  <FaTrashAlt />
                </button> */}

              {trashPopup && (
                <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex justify-center items-center z-50">
                  <div class="fixed inset-0 p-4 flex flex-wrap justify-center items-center w-full h-full z-[1000] before:fixed before:inset-0 before:w-full before:h-full before:bg-[rgba(0,0,0,0.5)] overflow-auto font-[sans-serif]">
                    <div class="w-full max-w-md bg-white shadow-lg rounded-lg p-6 relative">
                      <button onClick={trashIconPopup}>
                        <svg
                          class="w-3 cursor-pointer shrink-0 fill-gray-400 hover:fill-red-500 float-right"
                          viewBox="0 0 320.591 320.591"
                        >
                          <path
                            d="M30.391 318.583a30.37 30.37 0 0 1-21.56-7.288c-11.774-11.844-11.774-30.973 0-42.817L266.643 10.665c12.246-11.459 31.462-10.822 42.921 1.424 10.362 11.074 10.966 28.095 1.414 39.875L51.647 311.295a30.366 30.366 0 0 1-21.256 7.288z"
                            data-original="#000000"
                          ></path>
                          <path
                            d="M287.9 318.583a30.37 30.37 0 0 1-21.257-8.806L8.83 51.963C-2.078 39.225-.595 20.055 12.143 9.146c11.369-9.736 28.136-9.736 39.504 0l259.331 257.813c12.243 11.462 12.876 30.679 1.414 42.922-.456.487-.927.958-1.414 1.414a30.368 30.368 0 0 1-23.078 7.288z"
                            data-original="#000000"
                          ></path>
                        </svg>
                      </button>

                      <div class="my-8 text-center">
                        <svg
                          class="w-14 fill-red-500 inline"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1Zm1-3h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"
                            data-original="#000000"
                          />
                          <path
                            d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Zm4 0v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"
                            data-original="#000000"
                          />
                        </svg>
                        <h4 class="text-gray-800 text-lg font-semibold mt-4">
                          Are you sure you want to delete this variant?
                        </h4>
                      </div>

                      <div class="flex flex-col space-y-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleDeleteVariant(mainVariantId, variant._id)
                          }
                          class="px-4 py-2 rounded-lg text-white text-sm tracking-wide bg-red-500 hover:bg-red-600 active:bg-red-500"
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={trashIconPopup}
                          class="px-4 py-2 rounded-lg text-gray-800 text-sm tracking-wide bg-gray-200 hover:bg-gray-300 active:bg-gray-200"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {popup && (
            <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex justify-center items-center z-50">
              <div className="bg-white w-11/12 sm:w-3/4 lg:w-1/2 p-4 md:p-8 rounded-lg shadow-lg h-3/4 ">
                <div className="flex items-center justify-between bg-slate-700 text-white font-semibold py-2 px-3 rounded-md">
                  <span>Update Variant</span>
                  <button
                    onClick={togglePopup}
                    className="hover:bg-gray-500 text-white font-bold py-1 px-2 rounded-full"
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
                <div className="overflow-y-auto h-3/4 p-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mt-4">
                    <div>
                      <div className="flex flex-col text-md text-gray-500 font-semibold">
                        <span>Thumbnail</span>
                        <div className="border p-2 rounded-lg">
                          <input
                            type="file"
                            name="thumbnail"
                            onChange={handleFileChange}
                            className="w-full"
                          />
                        </div>

                        <div className="flex flex-col gap-2 mt-4">
                          <div className="flex flex-col items-start gap-1">
                            <h2 className="font-medium">
                              Select Product Images
                            </h2>
                            <div className="text-sm flex items-center gap-2 text-gray-300">
                              [Select images in sequence]
                              <button
                                onClick={addImageInput}
                                className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                              >
                                +
                              </button>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2 bg-gray-100 p-4 rounded-lg w-full h-28 overflow-x-auto">
                            {selectedImages.map((image, index) => (
                              <div key={index} className="w-24 h-24 relative">
                                <img
                                  src={URL.createObjectURL(image)}
                                  alt={`Selected ${index + 1}`}
                                  className="w-full h-full object-cover rounded"
                                />
                                <button
                                  onClick={() => deleteImage(index)}
                                  className="absolute top-2 right-2 shadow-lg bg-red-500 hover:bg-red-400 text-white font-semibold rounded-full w-5 h-5 flex items-center justify-center"
                                >
                                  x
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        <label className="mt-4">Color Code</label>
                        <input
                          type="text"
                          className="border outline-none p-2 rounded-md w-full text-black"
                          name="colorCode"
                          value={formData.colorCode}
                          onChange={handleInputChange}
                        />

                        <label className="mt-4">Filter Color</label>
                        <select
                          name="filterColor"
                          value={formData.filterColor}
                          onChange={handleInputChange}
                          className="border p-2 border-gray-300 outline-none rounded-lg"
                        >
                          <option value="">Choose Color</option>
                          <option value="red">Red</option>
                          <option value="blue">Blue</option>
                          <option value="yellow">Yellow</option>
                          <option value="green">Green</option>
                          <option value="orange">Orange</option>
                          <option value="purple">Purple</option>
                          <option value="brown">Brown</option>
                          <option value="black">Black</option>
                          <option value="white">White</option>
                          <option value="gray">Gray</option>
                          <option value="pink">Pink</option>
                          <option value="gold">Gold</option>
                          <option value="silver">Silver</option>
                        </select>
                      </div>
                    </div>

                    <div className="font-semibold text-gray-500 flex flex-col gap-1">
                      <label className="">MRP</label>
                      <input
                        type="text"
                        className="border outline-none p-2 rounded-md w-full text-black"
                        name="mrp"
                        value={formData.mrp}
                        onChange={handleInputChange}
                      />

                      <label className="mt-4">MOP</label>
                      <input
                        type="text"
                        className="border outline-none p-2 rounded-md w-full text-black"
                        name="mop"
                        value={formData.mop}
                        onChange={handleInputChange}
                      />

                      {Object.entries(formData.variantFields).map(
                        ([key, value], index) => (
                          <div
                            key={index}
                            className="flex flex-col text-md mt-2 text-gray-500 font-semibold"
                          >
                            <label>{key}</label>
                            <input
                              type="text"
                              className="border outline-none p-2 rounded-md w-full"
                              name={key}
                              value={value}
                              onChange={handleInputChange}
                            />
                          </div>
                        )
                      )}

                      <Filter
                        type={type}
                        onSpecificationsChange={handleSpecificationsChange}
                      />
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleSubmit}
                  className="mt-4 bg-green-700 hover:bg-green-800 text-white font-semibold py-2 px-4 rounded-md w-full"
                >
                  Save
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 border-gray-600 rounded-2xl items-center  mb-2">
            <h3 className="text-lg text-gray-600 font-semibold rounded-lg text-left sm:text-left w-full sm:w-auto">
              <span className="text-green-600 block">
                <span className="text-cyan-700"> MRP : </span>₹ {variant.mrp}
              </span>
            </h3>
            <h3 className="text-lg text-gray-600 font-semibold rounded-lg text-left sm:text-left w-full sm:w-auto">
              <span className="text-green-600 block">
                {" "}
                <span className="text-cyan-700"> MOP :</span> ₹ {variant.mop}
              </span>
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {Object.entries(variant.variantFields).map(
              ([key, value], index) => (
                <React.Fragment key={index}>
                  {index !== 0 && <span>|</span>}
                  <h4 className="text-md text-gray-500 font-semibold">
                    {key}:
                    <span className="font-bold text-gray-800 pl-2">
                      {value}
                    </span>
                  </h4>
                </React.Fragment>
              )
            )}
          </div>

          <h4 className="border border-cyan-700 justify-end mr-2 rounded-xl p-2 text-md flex gap-2 mt-3 text-gray-500 font-semibold mb-2">
            <h1>Active</h1>
            <Toggle
              defaultChecked={variant.isActive}
              icons={false}
              onChange={(event) =>
                handleVariantIsActive(
                  event.target.checked,
                  mainVariantId,
                  variant._id
                )
              }
            />
          </h4>
        </div>
      </div>
    </>
  );
};

export default VariantCard;
