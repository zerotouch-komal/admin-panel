import React, { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
const BASE_URL = import.meta.env.VITE_BASE_URL;

const AddVariant = () => {
  const { variantId } = useParams();
  const location = useLocation();

  const [thumbnail, setThumbnail] = useState(null);
  const [colorCode, setColorCode] = useState("");
  const [filterColor, setFilterColor] = useState("");
  const [mrp, setMrp] = useState(0);
  const [mop, setMop] = useState(0);
  const [variantFields, setVariantFields] = useState({});
  const [selectedImages, setSelectedImages] = useState([]);

  const productName = location.state?.productName ?? "Product Name Not Found!";

  useEffect(() => {
    const fetchVariantFields = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/variantFields/${variantId}`
        );
        setVariantFields(response.data);
      } catch (error) {
        console.error("Error fetching variant fields:", error);
        toast.error("Failed to fetch variant fields.");
      }
    };

    fetchVariantFields();
  }, [variantId]);

  const handleInputChange = (key, value) => {
    setVariantFields((prevFields) => ({ ...prevFields, [key]: value }));
  };

  const handleThumbnailChange = (e) => {
    setThumbnail(e.target.files[0]);
  };

  const handleFileInputChange = (e) => {
    setSelectedImages((prevImages) => [...prevImages, ...e.target.files]);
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
    setSelectedImages((prevImages) => prevImages.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("thumbnail", thumbnail);
    selectedImages.forEach((photo) => data.append("photos", photo));
    data.append("colorCode", colorCode.trim());
    data.append("mrp", mrp);
    data.append("mop", mop);
    data.append("filterColor", filterColor);

    Object.keys(variantFields).forEach((key) => {
      const value = variantFields[key];
      if (typeof value === "string") {
        data.append(key, value.trim());
      } else {
        data.append(key, value);
      }
    });

    try {
      await axios.post(`${BASE_URL}/add-variant/${variantId}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Variant added successfully!", {
        position: "bottom-right",
        autoClose: 5000,
      });

      setColorCode("");
      setFilterColor("");
      setMrp(0);
      setMop(0);
      setSelectedImages([]);
    } catch (error) {
      console.error("Error adding variant:", error);
      toast.error("Failed to add variant!", {
        position: "bottom-right",
        autoClose: 5000,
      });
    }
  };

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        ADD VARIANT
      </h2>
      <div className="bg-white rounded-lg mx-2 md:mx-4 lg:mx-6 my-4 shadow-lg p-6 sm:p-8">
        <form onSubmit={handleSubmit}>
          <div className="bg-gray-100 p-6 rounded-lg">
            <h1 className="w-full text-start mb-2 p-3 text-gray-500 font-semibold  rounded-lg  focus:outline-none focus:ring-2 focus:ring-blue-500">
              {productName}
            </h1>
            <div className="rounded-lg border p-8 shadow-lg bg-white  w-full ">
              <div className="rounded-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-4">
                {Object.keys(variantFields).map((key) => (
                  <div key={key} className="p-4 border rounded-xl shadow-sm">
                    <h1 className="font-semibold text-gray-600 mb-1">{key}</h1>
                    <input
                      type="text"
                      onChange={(e) => handleInputChange(key, e.target.value)}
                      className="outline-none border rounded-md pl-2 py-1 w-full bg-slate-50"
                      required
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-1 rounded-2xl border p-4 shadow-sm bg-white w-full mt-8">
                <div className="mb-4">
                  <label className="font-semibold mb-2 text-gray-600">
                    Color Code
                  </label>
                  <input
                    type="text"
                    value={colorCode}
                    onChange={(e) => setColorCode(e.target.value)}
                    className="border outline-none bg-slate-50 border-gray-300 rounded-md px-2 py-2 w-full"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="font-semibold mb-2 text-gray-600 mr-2">
                    Filter Color
                  </label>
                  <select
                    name="filterColor"
                    value={filterColor}
                    onChange={(e) => setFilterColor(e.target.value)}
                    className="border p-1 border-gray-300 outline-none rounded-lg"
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

                <div className="mb-4">
                  <label className="font-semibold mb-2 text-gray-600">
                    MRP
                  </label>
                  <input
                    type="number"
                    value={mrp}
                    onChange={(e) => {
                      const value = e.target.value;
                      setMrp(value === "" ? "" : Math.max(0, Number(value)));
                    }}
                    className="border outline-none bg-slate-50 border-gray-300 rounded-md px-2 py-2 w-full"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="font-semibold mb-2 text-gray-600">
                    MOP
                  </label>
                  <input
                    type="number"
                    value={mop}
                    onChange={(e) => {
                      const value = e.target.value;
                      setMop(value === "" ? "" : Math.max(0, Number(value)));
                    }}
                    className="border outline-none bg-slate-50 border-gray-300 rounded-md px-2 py-2 w-full"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="font-semibold mb-2 text-gray-600">
                    Thumbnail
                  </label>
                  <input
                    type="file"
                    onChange={handleThumbnailChange}
                    className="border border-gray-300 bg-slate-50 rounded-md px-4 py-2 w-full"
                    required
                  />
                </div>
                <div className="flex flex-col gap-4 rounded">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                    <h2 className="font-medium">Select variant images</h2>
                    <span className="text-sm text-gray-500">
                      [Select images in sequence]
                    </span>
                    <button
                      type="button"
                      onClick={addImageInput}
                      className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center sm:ml-auto"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-4 bg-white p-4 rounded-lg">
                    {selectedImages.map((image, index) => (
                      <div key={index} className="w-24 h-24 relative">
                        <img
                          src={URL.createObjectURL(image)}
                          alt={`Selected ${index + 1}`}
                          className="w-full h-full object-cover rounded"
                        />
                        <button
                          type="button"
                          onClick={() => deleteImage(index)}
                          className="absolute top-2 right-2 shadow-lg bg-red-500 hover:bg-red-400 text-white font-semibold rounded-full w-5 h-5 flex items-center justify-center"
                        >
                          x
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-green-800 text-white rounded-xl font-semibold hover:bg-green-900 px-4 py-2 mt-8 w-full"
              >
                Add Variant
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
};

export default AddVariant;
