import React, { useState } from "react";
import UpdateCategory from "./MainCategoryEdit";
import { toast } from "react-toastify";
import axios from "axios";
const BASE_URL = import.meta.env.VITE_BASE_URL;

const UploadCategory = () => {
  const [cat_name, setCatName] = useState("");
  const [Catimg, setCatimg] = useState([]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setCatimg([...Catimg, ...files]);
  };

  const handleSubmit = async () => {
    try {
      if (!cat_name) {
        return toast.error("Please fill all the information", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }

      const formData = new FormData();
      formData.append("name", cat_name);

      const imageFiles = Catimg.map((image) => {
        formData.append("Categpry Images", image);
        return image;
      });

      await axios.post(`${BASE_URL}/category`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Category added successfully", {
        position: "bottom-right",
        autoClose: 5000,
      });
      setCatName("");
      setCatimg([]);
    } catch (error) {
      if (error.response && error.response.status === 413) {
        toast.error("Image size should be less than 1 MB");
      } else {
        toast.error("Failed to add category!", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }
    }
  };

  return (
    <>
      <div>
        <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
          CATEGORY{" "}
        </h2>
        <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:8 my-4 max-sm:mx-2 shadow-lg p-6 ">
          <div className="grid grid-cols-1 gap-5 p-4 rounded-lg mt-3 border border-cyan-700 shadow-lg">
            <div className="flex flex-col gap-1">
              <h5 className="font-medium">Category Name :</h5>
              <input
                type="text"
                className="border border-gray-300 rounded-lg p-2  focus:outline-none"
                value={cat_name}
                onChange={(e) => setCatName(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-1">
              <h5 className="font-medium">Category Images :</h5>
              <input
                type="file"
                className="outline-none  p-0.5 pl-1 rounded w-60"
                accept="image/jpeg, image/png"
                onChange={handleImageChange}
              />
            </div>
            <div className="">
              <button
                type="button"
                className="bg-green-700 w-full hover:bg-green-800 text-white font-semibold py-2 px-6 border border-green-500 rounded-lg focus:outline-none focus:shadow-outline"
                onClick={handleSubmit}
              >
                Upload
              </button>
            </div>
          </div>

          <UpdateCategory />
        </div>
      </div>
    </>
  );
};

export default UploadCategory;
