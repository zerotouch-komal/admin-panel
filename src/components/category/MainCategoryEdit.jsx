import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaPencilAlt } from "react-icons/fa";
import { toast } from "react-toastify";
const BASE_URL = import.meta.env.VITE_BASE_URL;
import { FaStackExchange } from "react-icons/fa";
import Toggle from "react-toggle";

const UpdateCategory = () => {
  const [categories, setCategories] = useState([]);
  const [editedCategoryName, setEditedCategoryName] = useState({});
  const [editedCategoryImage, setEditedCategoryImage] = useState({});
  const [flipped, setFlipped] = useState({});

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/categories`);
        setCategories(response.data);
      } catch (error) {
        console.error("Error Fetching data: ", error);
      }
    };
    fetchCategories();
  }, []);

  const handleCategoryUpdate = async (categoryId, newName, newImage) => {
    try {
      const formData = new FormData();
      if (newName) formData.append("name", newName);
      if (newImage) formData.append("image", newImage);

      await axios.post(`${BASE_URL}/category/${categoryId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const updatedResponse = await axios.get(
        `${BASE_URL}/category/${categoryId}`
      );
      const updatedCategory = updatedResponse.data;

      setEditedCategoryImage((prevImages) => ({
        ...prevImages,
        [categoryId]: updatedCategory.categoryImage || null,
      }));

      setCategories((prevCategories) =>
        prevCategories.map((cat) =>
          cat._id === categoryId ? updatedCategory : cat
        )
      );

      toggleFlip(categoryId);
      toast.success("Category updated successfully", {
        position: "bottom-right",
        autoClose: 5000,
      });
    } catch (error) {
      if (error.response && error.response.status === 413) {
        toast.error("Image size should be less than 1 MB");
      } else {
        toast.error("Failed to update category!", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }
    }
  };

  const handleSubmit = async (categoryId) => {
    try {
      const newName = editedCategoryName[categoryId];
      const newImage = editedCategoryImage[categoryId];

      if (newName || newImage) {
        await handleCategoryUpdate(categoryId, newName, newImage);

        setEditedCategoryName((prevNames) => ({
          ...prevNames,
          [categoryId]: "",
        }));
        setEditedCategoryImage((prevImages) => ({
          ...prevImages,
          [categoryId]: null,
        }));
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleImageChange = (categoryId, event) => {
    setEditedCategoryImage((prevImages) => ({
      ...prevImages,
      [categoryId]: event.target.files[0],
    }));
  };

  const toggleFlip = (categoryId) => {
    setFlipped((prevFlipped) => ({
      ...prevFlipped,
      [categoryId]: !prevFlipped[categoryId],
    }));
  };

  const handleCategoryIsActive = (isActive, categoryId) => {
    const setCategoryIsActive = async () => {
      try {
        const response = await axios.post(
          `${BASE_URL}/set-category-isActive/${categoryId}`,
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
    setCategoryIsActive();
  };

  return (
    <div className="w-full mt-8   rounded-lg pb-4 shadow-sm">
      <div className="flex flex-row  bg-teal-50 border border-cyan-700  pl-2 py-2  mx-1 my-2 rounded-md">
        <FaStackExchange className="text-2xl font-medium pt-1" />
        <h4 className="text-lg font-medium px-2">All Categories</h4>
      </div>

      <div className="m-1 mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ">
        {categories.map((cat) => (
          <div
            key={cat._id}
            className="border border-cyan-700 bg-white  rounded-lg overflow-hidden shadow-xl flex flex-col items-center p-4 relative"
          >
            {flipped[cat._id] ? (
              <div className="w-full">
                <div className="mt-2 w-full h-32 rounded-lg overflow-hidden shadow-md relative">
                  <input
                    type="file"
                    onChange={(e) => handleImageChange(cat._id, e)}
                    className="w-full h-full object-contain border p-2"
                  />
                </div>
                <input
                  type="text"
                  value={editedCategoryName[cat._id] || ""}
                  onChange={(e) => {
                    setEditedCategoryName((prevNames) => ({
                      ...prevNames,
                      [cat._id]: e.target.value,
                    }));
                  }}
                  className="border rounded w-full px-2 py-1 mt-2 focus:outline-none focus:border-blue-500"
                  placeholder="New category name"
                />

                <div className="flex justify-between mt-2">
                  <button
                    onClick={() => handleSubmit(cat._id)}
                    className="bg-blue-100 hover:bg-blue-200 text-black font-bold py-4 px-2 rounded-full focus:outline-none focus:shadow-outline"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => toggleFlip(cat._id)}
                    className="bg-red-100 hover:bg-red-200 text-black font-bold py-3 px-4 rounded-full focus:outline-none focus:shadow-outline"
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
              <div className="border border-gray-300 py-3  shadow-lg w-full flex flex-col -p-4 items-center relative rounded-2xl">
                <FaPencilAlt
                  onClick={() => toggleFlip(cat._id)}
                  className="text-emerald-700 hover:text-emerald-800 cursor-pointer absolute top-2 right-2"
                />
                {cat.categoryImage ? (
                  <div className="mt-2 w-32 h-32 rounded-full overflow-hidden shadow-md relative bg-white">
                    <img
                      src={`${BASE_URL}/${cat.categoryImage}`}
                      alt={`Category ${cat.categoryName} image`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="text-gray-500 mt-2">No image found</div>
                )}
                <h3 className="text-sm font-bold mt-2 text-center">
                  {cat.categoryName}
                </h3>
              </div>
            )}
            <h4 className="border bg-cyan-200 border-gray-400 w-full shadow-lg rounded-full text-md flex px-2 py-2 justify-between mt-3 text-gray-500 font-semibold mb-2">
              <h1>Active</h1>
              <Toggle
                defaultChecked={cat.isActive}
                icons={false}
                onChange={(event) =>
                  handleCategoryIsActive(event.target.checked, cat._id)
                }
              />
            </h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpdateCategory;
