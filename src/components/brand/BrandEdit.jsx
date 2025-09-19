import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { FaPencilAlt, FaTags } from "react-icons/fa";
import { AuthContext } from "../../auth/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
const BASE_URL = import.meta.env.VITE_BASE_URL;
import Toggle from "react-toggle";

const Brand = () => {
  const [brands, setBrands] = useState([]);
  const [filteredBrands, setFilteredBrands] = useState([]);
  const [editedBrandName, setEditedBrandName] = useState({});
  const [editedBrandImage, setEditedBrandImage] = useState({});
  const [flipped, setFlipped] = useState({});
  const { userRole } = useContext(AuthContext);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/brands`);
        setBrands(response.data);
        setFilteredBrands(response.data);
      } catch (error) {
        console.error("Error Fetching data: ", error);
      }
    };
    fetchBrands();
  }, []);

  useEffect(() => {
    const filtered = brands.filter((brand) =>
      brand.brandName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBrands(filtered);
  }, [searchTerm, brands]);

  const handleBrandUpdate = async (brandId, newName, newImage) => {
    if (userRole !== 0) return;
    try {
      const formData = new FormData();
      if (newName) formData.append("name", newName);
      if (newImage) formData.append("image", newImage);

      await axios.post(`${BASE_URL}/brand/${brandId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const updatedResponse = await axios.get(`${BASE_URL}/brand/${brandId}`);
      const updatedBrand = updatedResponse.data;

      setEditedBrandImage((prevImages) => ({
        ...prevImages,
        [brandId]: updatedBrand.brandImage || null,
      }));

      setBrands((prevBrands) =>
        prevBrands.map((bran) => (bran._id === brandId ? updatedBrand : bran))
      );

      toggleFlip(brandId);

      toast.success("Brand updated successfully", {
        position: "bottom-right",
        autoClose: 5000,
      });
    } catch (error) {
      if (error.response && error.response.status === 413) {
        toast.error("Image size should be less than 1 MB");
      } else {
        toast.error("Failed to Update brand!", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }
    }
  };

  const handleSubmit = async (brandId) => {
    if (userRole !== 0) return;
    try {
      const newName = editedBrandName[brandId];
      const newImage = editedBrandImage[brandId];

      if (newName || newImage) {
        await handleBrandUpdate(brandId, newName, newImage);

        setEditedBrandName((prevNames) => ({
          ...prevNames,
          [brandId]: "",
        }));
        setEditedBrandImage((prevImages) => ({
          ...prevImages,
          [brandId]: null,
        }));
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleImageChange = (brandId, event) => {
    if (userRole !== 0) return;
    setEditedBrandImage((prevImages) => ({
      ...prevImages,
      [brandId]: event.target.files[0],
    }));
  };

  const toggleFlip = (brandId) => {
    setFlipped((prevFlipped) => ({
      ...prevFlipped,
      [brandId]: !prevFlipped[brandId],
    }));
  };

  const handleBrandIsActive = (isActive, brandId) => {
    const setBrandIsActive = async () => {
      try {
        const response = await axios.post(
          `${BASE_URL}/set-brand-and-model-isActive/${brandId}`,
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
    setBrandIsActive();
  };

  const brandToModel = (brandId) => {
    navigate(`/models`, { state: { brandId } });
  };

  return (
    <div className="w-full mt-8 bg-white rounded-lg pb-4 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between bg-teal-50 border border-teal-100 pl-2 py-2 mx-1 my-4 rounded-md">
        <div className="flex items-center">
          <FaTags className="text-2xl font-medium" />
          <h4 className="text-lg font-medium px-2">All Brands</h4>
        </div>
        <div className="flex mt-2 sm:mt-0 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search by Brand Name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-500 rounded-l-full px-4 py-2 focus:outline-none w-full sm:w-auto text-md"
          />
          <button
            className="bg-black text-white rounded-r-full px-4 py-2 ml-1 focus:outline-none w-full sm:w-auto"
            onClick={() =>
              setFilteredBrands(
                brands.filter((brand) =>
                  brand.brandName
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase())
                )
              )
            }
          >
            Search
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredBrands.map((bran) => (
          <div
            key={bran._id}
            className="border border-cyan-700 bg-white rounded-lg overflow-hidden shadow-xl flex flex-col items-center p-4 relative"
          >
            {flipped[bran._id] ? (
              userRole === 0 ? (
                <div className="w-full">
                  <div className="mt-2 w-full h-32 rounded-lg overflow-hidden shadow-md relative ">
                    <input
                      type="file"
                      onChange={(e) => handleImageChange(bran._id, e)}
                      className="w-full h-full object-contain border p-2"
                    />
                  </div>
                  <input
                    type="text"
                    value={editedBrandName[bran._id] || ""}
                    onChange={(e) => {
                      setEditedBrandName((prevNames) => ({
                        ...prevNames,
                        [bran._id]: e.target.value,
                      }));
                    }}
                    className="border rounded w-full px-2 py-1 mt-2 focus:outline-none border-cyan-500 focus:border-blue-500"
                    placeholder="New Brand Name"
                  />
                  <div className="flex justify-between mt-4">
                    <button
                      onClick={() => handleSubmit(bran._id)}
                      className="bg-blue-100 hover:bg-blue-200 text-black font-bold py-4 px-2 rounded-full focus:outline-none focus:shadow-outline"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => toggleFlip(bran._id)}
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
                <div className="w-full flex flex-col items-center relative">
                  {bran.brandImage ? (
                    <div className="mt-2 w-32 h-32 rounded-full overflow-hidden shadow-md relative">
                      <img
                        src={`${BASE_URL}/${bran.brandImage}`}
                        alt={`Brand ${bran.brandName} image`}
                        className="w-full h-full object-cover "
                      />
                    </div>
                  ) : (
                    <div className="text-gray-500 mt-2">No image found</div>
                  )}
                  <h3 className="text-lg font-semibold mt-4 text-center">
                    {bran.brandName}
                  </h3>
                </div>
              )
            ) : (
              <div className="border border-gray-300 py-3 rounded-2xl shadow-lg w-full flex flex-col items-center relative">
                {userRole === 0 && (
                  <FaPencilAlt
                    onClick={() => toggleFlip(bran._id)}
                    className="text-emerald-700 hover:text-emerald-800 cursor-pointer absolute top-2 right-2"
                  />
                )}
                {bran.brandImage ? (
                  <div className="mt-2 w-32 h-32 rounded-full overflow-hidden shadow-md relative cursor-pointer">
                    <img
                      src={`${BASE_URL}/${bran.brandImage}`}
                      alt={`Brand ${bran.brandName} image`}
                      className=" w-full h-full object-cover"
                      onClick={() => brandToModel(bran._id)}
                    />
                  </div>
                ) : (
                  <div className="text-gray-500 mt-2">No image found</div>
                )}
                <h3 className="text-lg font-semibold mt-4 text-center">
                  {bran.brandName}
                </h3>
              </div>
            )}
            {userRole == 0 && (
                <h4 className="border bg-cyan-200 border-gray-400 w-full shadow-lg rounded-full text-md flex px-2 py-2 justify-between mt-3 text-gray-500 font-semibold mb-2">
                  <h1>Active</h1>
                  <Toggle
                    defaultChecked={bran.isActive}
                    icons={false}
                    onChange={(event) =>
                      handleBrandIsActive(event.target.checked, bran._id)
                    }
                  />
                </h4>
              )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Brand;
