import React, { useState, useEffect } from "react";
import axios from "axios";
import Updatesubcategory from "./SubCategoryEdit";
const BASE_URL = import.meta.env.VITE_BASE_URL;
import { toast } from "react-toastify";

const AddSubCat = () => {
  const [categories, setCategories] = useState([]);
  const [subcat, setSubcat] = useState("");
  const [selectedCat, setSelectedCat] = useState("");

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

  const SubmitSubCat = async () => {
    try {
      if (!subcat || !selectedCat) {
        return toast.error("Please fill all the information", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }

      const formData = new FormData();
      formData.append("name", subcat);
      formData.append("category", selectedCat);

      await axios.post(`${BASE_URL}/sub-category`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("SubCategory added successfully", {
        position: "bottom-right",
        autoClose: 5000,
      });
      setSubcat("");
    } catch (error) {
      if (error.response && error.response.status === 413) {
        toast.error("Image size should be less than 1 MB");
      } else {
        toast.error("Failed to add sub-category!", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }
    }
  };

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        SUBCATEGORY{" "}
      </h2>
      <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:8 my-4 max-sm:mx-2 shadow-lg p-6 ">
        <div className="grid grid-cols-1 gap-5 p-4 rounded-lg mt-3 border border-cyan-700 shadow-lg">
          <div>
            <select
              className="border p-0.5 pl-2 pr-2 border-gray-300 outline-none rounded font-medium"
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.categoryName}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <h5 className="font-medium">Sub-Category Name</h5>
            <input
              type="text"
              className="border border-gray-300 rounded-lg p-2  focus:outline-none"
              value={subcat}
              onChange={(e) => setSubcat(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-1">
            <h5 className="font-medium">Sub-Category Image</h5>
            <input
              type="file"
              className="outline-none  p-0.5 pl-1 rounded w-60"
              accept="image/jpeg, image/png"
            />
          </div>

          <div>
            <button
              type="button"
              className="bg-green-700 w-full hover:bg-green-800 text-white font-semibold py-2 px-6 border border-green-500 rounded-lg focus:outline-none focus:shadow-outline"
              onClick={SubmitSubCat}
            >
              Upload
            </button>
          </div>
        </div>

        <div className="row mt-3">
          <div className="col-md-6">
            <Updatesubcategory />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddSubCat;
