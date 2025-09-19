import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import Toggle from "react-toggle";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const OfferForRetailers = () => {
  const [allRetailerOffers, setAllRetailerOffers] = useState([]);
  const [formData, setFormData] = useState({
    latitude: "",
    longitude: "",
    offerArea: "",
    expiryDate: "",
    isAllRegion: true,
    details: "",
    banner: null,
    photos: [],
  });


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/view-all-retailer-offers`
        );
        setAllRetailerOffers(response.data);
      } catch (error) {
        console.error("Error fetching offer for retailers : ", error);
      }
    };
    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({
      ...formData,
      [name]: name === "photos" ? Array.from(files) : files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append("latitude", formData.latitude);
    form.append("longitude", formData.longitude);
    form.append("offerArea", formData.offerArea);
    form.append("expiryDate", formData.expiryDate);
    form.append("isAllRegion", formData.isAllRegion);
    form.append("details", formData.details);
    form.append("banner", formData.banner);
    formData.photos.forEach((photo, index) => {
      form.append(`photos[${index}]`, photo);
    });
  
    try {
      const response = await axios.post(
        `${BASE_URL}/set-offer-for-retailers`,
        form,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      toast.success("Offer added successfully!");
      setAllRetailerOffers([...allRetailerOffers, response.data]);
      setFormData({
        latitude: "",
        longitude: "",
        offerArea: "",
        expiryDate: "",
        isAllRegion: true,
        details: "",
        banner: null,
        photos: [],
      });
    } catch (error) {
      if (error.response && error.response.status === 413) {
        toast.error("Image sizes should be less than 1 MB");
      } else {
        console.error("Error adding offer: ", error);
        toast.error("Error adding offer!");
      }
    }
  };
  

  return (
    <div>
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">OFFER FOR RETAILERS</h2>
      <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:mx-8 max-sm:mx-2 my-4 shadow-lg p-6">
        <div className="mb-6 border border-gray-600  bg-gray-50 rounded-lg ">
          <h1 className="font-semibold text-black p-4">Add New Offer</h1>
          <form
            className="border rounded-xl m-4 p-4 bg-white shadow-md"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="mb-4">
                <h1 className="text-black font-semibold  mb-1">Latitude</h1>
                <input
                  type="text"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleInputChange}
                  className="rounded-md w-full outline-none p-1  border bg-sky-100 focus:ring-1 focus:ring-gray-400"
                />
              </div>
              <div className="mb-4">
                <h1 className="text-black font-semibold mb-1">Longitude</h1>
                <input
                  type="text"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleInputChange}
                  className="rounded-md w-full outline-none p-1 border bg-sky-100 focus:ring-1 focus:ring-gray-400"
                />
              </div>
              <div className="mb-4">
                <h1 className="text-black font-semibold  mb-1">Offer Area</h1>
                <input
                  type="text"
                  name="offerArea"
                  value={formData.offerArea}
                  onChange={handleInputChange}
                  className="rounded-md w-full outline-none p-1 border bg-sky-100 focus:ring-1 focus:ring-gray-400"
                  placeholder="In Kilometers"
                />
              </div>
              <div className="mb-4 ">
                <h1 className="text-black font-semibold  mb-1">Expiry Date</h1>
                <input
                  type="date"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleInputChange}
                  className="border w-full bg-sky-100 focus:ring-1 focus:ring-gray-400 border-gray-300 rounded-md px-2 p-0.5 focus:outline-none"
                />
              </div>
              <div className="mb-4 bg-sky-100 rounded-lg p-2 ">
                <h1 className="text-black font-semibold  mb-1">Banner  <span className="text-gray-400 font-normal">| Ratio : 16:9 </span></h1>
               
                <input
                  type="file"
                  name="banner"
                  onChange={handleFileChange}
                  className="text-black w-full "
                />
              </div>
              <div className="mb-4 bg-sky-100 rounded-lg p-2">
                <h1 className="text-black font-semibold  mb-1">Photos</h1>
                <input
                  type="file"
                  name="photos"
                  multiple
                  onChange={handleFileChange}
                  className="text-black w-full"
                />
              </div>
              <div className="mb-4 flex gap-2 items-center border rounded-lg pl-2 p-1  bg-sky-100 ">
                <h1 className="text-black font-semibold  mb-1">All Region</h1>
                <Toggle
                  name="isAllRegion"
                  defaultChecked={formData.isAllRegion}
                  icons={false}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="mb-4">
              <h1 className="text-black font-semibold  mb-1">Details</h1>
              <input
                type="text"
                name="details"
                value={formData.details}
                onChange={handleInputChange}
                className="rounded-md w-full outline-none p-1 border bg-sky-100 focus:ring-1 focus:ring-gray-400"
              />
            </div>
            <button
              type="submit"
              className="text-gray-700 hover:bg-blue-400 bg-blue-300 p-2 rounded-full font-semibold px-8 mt-4"
            >
              Submit
            </button>
          </form>
        </div>
        <div className="">
          {allRetailerOffers &&
            allRetailerOffers.map((offer) => (
              <div
                key={offer._id}
                className="mb-6 p-5 border rounded-lg shadow-lg bg-gray-50"
              >
                <div className=" grid grid-cols-3 gap-3 border p-4 py-8 rounded-lg mb-6 shadow-md">
                  <div className="text-gray-500 font-semibold">
                    <h1 className="mb-1">Details</h1>
                    <input
                      type="text"
                      className="outline-none border rounded-md p-1 w-full"
                      value={offer.details.details}
                    />
                  </div>
                  <div className="text-gray-500 font-semibold">
                    <h1 className="mb-1">Latitude</h1>
                    <input
                      type="text"
                      className="outline-none border rounded-md p-1"
                      value={offer.latitude}
                    />
                  </div>
                  <div className="text-gray-500 font-semibold">
                    <h1 className="mb-1">Longitude</h1>
                    <input
                      type="text"
                      className="outline-none border rounded-md p-1"
                      value={offer.longitude}
                    />
                  </div>
                  <div className="text-gray-500 font-semibold">
                    <h1 className="mb-1">All Region</h1>
                    <input
                      type="text"
                      className="outline-none border rounded-md p-1"
                      value={offer.isAllRegion ? "Active" : "Inactive"}
                    />
                  </div>
                  <div className="text-gray-500 font-semibold">
                    <h1 className="mb-1">Offer Area</h1>
                    <input
                      type="text"
                      className="outline-none border rounded-md p-1"
                      value={offer.offerArea}
                    />
                  </div>
                  <div className="text-gray-500 font-semibold">
                    <h1 className="mb-1"> Added Date</h1>{" "}
                    <input
                      type="text"
                      className="outline-none border rounded-md p-1"
                      value={new Date(offer.date).toLocaleDateString()}
                    />
                  </div>
                  <div className="text-gray-500 font-semibold">
                    <h1 className="mb-1">Expiry Date</h1>{" "}
                    <input
                      type="text"
                      className="outline-none border rounded-md p-1"
                      value={new Date(offer.expiryDate).toLocaleDateString()}
                    />
                  </div>
                  <div className="text-gray-500 font-semibold">
                    <h1 className="mb-1">Status</h1>
                    <input
                      type="text"
                      className="outline-none border rounded-md p-1"
                      value={offer.isActive ? "Active" : "Inactive"}
                    />
                  </div>
                </div>
                <div className="mt-2 border-b border-gray-400 pb-4">
                  <h4 className="font-semibold text-gray-700">Photos</h4>
                  <div className="flex space-x-2 flex-wrap">
                    {offer.details &&
                      offer.details.offerPhotoList &&
                      offer.details.offerPhotoList.map((photo, index) => (
                        <img
                          key={index}
                          src={`${BASE_URL}/${photo}`}
                          alt="Offer"
                          className="w-32 h-32 mt-1 object-cover rounded-md border border-gray-200"
                        />
                      ))}
                  </div>
                </div>
                <h4 className="mt-4 font-semibold text-gray-700">Banner</h4>
                <img
                  src={`${BASE_URL}/${offer.banner}`}
                  alt="Banner"
                  className="w-full h-48 object-cover mt-1 rounded-md border border-gray-200"
                />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default OfferForRetailers;
