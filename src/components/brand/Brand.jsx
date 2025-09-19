import React, { useContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import BrandEdit from "./BrandEdit";
import { AuthContext } from "../../auth/AuthContext";
const BASE_URL = import.meta.env.VITE_BASE_URL;

const Brand = () => {
  const [brandName, setBrandName] = useState("");
  const [brandImg, setBrandImg] = useState([]);
  const { userRole } = useContext(AuthContext);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setBrandImg([...brandImg, ...files]);
  };

  const handleSubmit = async () => {
    try {
      if (!brandName) {
        return toast.error("Please fill all the information", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }

      const formData = new FormData();
      formData.append("name", brandName);

      brandImg.forEach((image) => {
        formData.append("Brand Images", image);
      });

      await axios.post(`${BASE_URL}/brand`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Brand added successfully", {
        position: "bottom-right",
        autoClose: 5000,
      });
      setBrandName("");
      setBrandImg([]);
    } catch (error) {
      if (error.response && error.response.status === 413) {
        toast.error("Image size should be less than 1 MB");
      } else {
        toast.error("Failed to add brand!", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }
    }
  };

  return (
    <div className="w-full">
      {userRole === 0 ? (
        <>
          <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
            BRAND
          </h2>
          <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:8 my-4 max-sm:mx-2 shadow-lg p-6 ">
            <div className="grid grid-cols-1 gap-5 p-4 rounded-lg mt-3 border border-cyan-700 shadow-lg">
              <div className="flex flex-col gap-1">
                <h5 className="font-medium">Brand Name :</h5>
                <input
                  type="text"
                  className="border border-gray-300 rounded-lg p-2 focus:outline-none"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-1">
                <h5 className="font-medium">Brand Images :</h5>
                <input
                  type="file"
                  className="outline-none p-0.5 pl-1 rounded w-60"
                  accept="image/jpeg, image/png"
                  multiple
                  onChange={handleImageChange}
                />
              </div>
              <div>
                <button
                  type="button"
                  className="bg-green-700 w-full sm: hover:bg-green-800 text-white font-semibold py-2 px-6 border border-green-500 rounded-lg focus:outline-none focus:shadow-outline"
                  onClick={handleSubmit}
                >
                  Upload
                </button>
              </div>
            </div>
            <BrandEdit />
          </div>
        </>
      ) : (
        <div className="bg-white rounded-lg m-5 shadow-lg p-3 ">
          <BrandEdit />
        </div>
      )}
    </div>
  );
};

export default Brand;
