import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaPencilAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import { FaBandcamp } from "react-icons/fa6";
const BASE_URL = import.meta.env.VITE_BASE_URL;
import Toggle from "react-toggle";

const Updatesubcategory = () => {
  const [subcategories, setSubcategories] = useState([]);
  const [editedSubcategoryName, setEditedSubcategoryName] = useState({});
  const [editedSubcategoryImage, setEditedSubcategoryImage] = useState({});
  const [flipped, setFlipped] = useState({});

  useEffect(() => {
    const fetchSubcategories = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/sub-categories`);
        setSubcategories(response.data);
      } catch (error) {
        console.error("Error Fetching data: ", error);
      }
    };
    fetchSubcategories();
  }, []);

  const handlesubcategoryUpdate = async (subcategoryId, newName, newImage) => {
    try {
      const formData = new FormData();
      if (newName) formData.append("name", newName);
      if (newImage) formData.append("image", newImage);

      await axios.post(
        `${BASE_URL}/update-sub-category/${subcategoryId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const updatedResponse = await axios.get(
        `${BASE_URL}/sub-category/${subcategoryId}`
      );
      const updatedSubcategory = updatedResponse.data;

      setSubcategories((prevSubcategories) =>
        prevSubcategories.map((subcat) =>
          subcat._id === subcategoryId ? updatedSubcategory : subcat
        )
      );

      toggleFlip(subcategoryId);
      toast.success("Subcategory updated successfully", {
        position: "bottom-right",
        autoClose: 5000,
      });
    } catch (error) {
      if (error.response && error.response.status === 413) {
        toast.error("Image size should be less than 1 MB");
      } else {
        toast.error("Failed to update sub-category!", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }
    }
  };

  const handleSubmit = async (subcategoryId) => {
    try {
      const newName = editedSubcategoryName[subcategoryId];
      const newImage = editedSubcategoryImage[subcategoryId];

      if (newName || newImage) {
        await handlesubcategoryUpdate(subcategoryId, newName, newImage);

        setEditedSubcategoryName((prevNames) => ({
          ...prevNames,
          [subcategoryId]: "",
        }));
        setEditedSubcategoryImage((prevImages) => ({
          ...prevImages,
          [subcategoryId]: null,
        }));
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleImageChange = (subcategoryId, event) => {
    setEditedSubcategoryImage((prevImages) => ({
      ...prevImages,
      [subcategoryId]: event.target.files[0],
    }));
  };

  const toggleFlip = (subcategoryId) => {
    setFlipped((prevFlipped) => ({
      ...prevFlipped,
      [subcategoryId]: !prevFlipped[subcategoryId],
    }));
  };

  const handleSubCategoryIsActive = (isActive, subcategoryId) => {
    const setSubCategoryIsActive = async () => {
      try {
        const response = await axios.post(
          `${BASE_URL}/set-sub-category-isActive/${subcategoryId}`,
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
    setSubCategoryIsActive();
  };

  return (
    <div className="w-full mt-8  rounded-lg pb-4 ">
      <div className="flex flex-row  bg-teal-50 border border-cyan-700  pl-2 py-2  mx-1 my-2 rounded-md">
        <FaBandcamp className="text-2xl font-medium pt-1" />
        <h4 className="text-lg font-medium px-2">All Subcategories</h4>
      </div>

      <div className="m-1 mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {subcategories.map((subcat) => (
          <div
            key={subcat._id}
            className="border border-cyan-700 bg-white rounded-lg overflow-hidden shadow-xl flex flex-col items-center p-4 relative"
          >
            {flipped[subcat._id] ? (
              <div className="w-full">
                <div className="mt-2 w-full h-32 rounded-lg overflow-hidden shadow-lg relative  ">
                  <input
                    type="file"
                    onChange={(e) => handleImageChange(subcat._id, e)}
                    className="w-full h-full object-contain border  p-2 "
                  />
                </div>
                <input
                  type="text"
                  value={editedSubcategoryName[subcat._id] || ""}
                  onChange={(e) => {
                    setEditedSubcategoryName((prevNames) => ({
                      ...prevNames,
                      [subcat._id]: e.target.value,
                    }));
                  }}
                  className="border rounded w-full px-2 py-1 mt-2 focus:outline-none border-cyan-500 focus:border-blue-500"
                  placeholder="New subcategory name"
                />
                <div className="flex gap-2 justify-around mt-2 ">
                  <button
                    onClick={() => handleSubmit(subcat._id)}
                    className="bg-blue-100 hover:bg-blue-200 text-black font-bold py-4 px-2 rounded-full focus:outline-none focus:shadow-outline"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => toggleFlip(subcat._id)}
                    className=" bg-red-100 hover:bg-red-200 text-black font-bold py-3 px-4 rounded-full focus:outline-none focus:shadow-outline"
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
              </div>
            ) : (
              <div className=" border border-gray-300 py-3 rounded-2xl shadow-lg w-full flex flex-col items-center relative  ">
                <FaPencilAlt
                  onClick={() => toggleFlip(subcat._id)}
                  className="text-emerald-800  hover:text-emerald-900 cursor-pointer absolute top-2 right-2"
                />
                {subcat.subCategoryImage ? (
                  <div className="mt-2 w-32 h-32 rounded-full overflow-hidden shadow-md relative">
                    <img
                      src={`${BASE_URL}/${subcat.subCategoryImage}`}
                      alt={`Category ${subcat.subCategoryName} image`}
                      className="w-full h-full object-contain "
                    />
                  </div>
                ) : (
                  <div className="text-gray-500 mt-2">No image found</div>
                )}
                <h3 className="text-sm font-bold mt-2 text-center ">
                  {subcat.subCategoryName}
                </h3>
              </div>
            )}
            <h4 className="border bg-cyan-200 border-gray-400 w-full shadow-lg rounded-full text-md flex px-2 py-2 justify-between mt-3 text-gray-500 font-semibold mb-2">
              <h1>Active</h1>
              <Toggle
                defaultChecked={subcat.isActive}
                icons={false}
                onChange={(event) =>
                  handleSubCategoryIsActive(event.target.checked, subcat._id)
                }
              />
            </h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Updatesubcategory;
