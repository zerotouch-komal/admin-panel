import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
const BASE_URL = import.meta.env.VITE_BASE_URL;

const VideoLinkAndThumbnail = ({ variantId, productName }) => {
  const [linkThumbnail, setLinkThumbnail] = useState({});
  const [newThumbnail, setNewThumbnail] = useState("");
  const [productLink, setProductLink] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/view-model-video-link-thumbnail/${variantId}`
        );
        setLinkThumbnail(response.data);
      } catch (error) {
        console.error("Error Fetching link and video: ", error);
      }
    };

    fetchData();
  }, []);

  const getYouTubeEmbedUrl = (url) => {
    const videoIdMatch = url?.match(
      /(?:youtube\.com\/(?:[^/]+\/.+|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/i
    );
    return videoIdMatch
      ? `https://www.youtube.com/embed/${videoIdMatch[1]}`
      : null;
  };

  const embedUrl = linkThumbnail
    ? getYouTubeEmbedUrl(linkThumbnail.link)
    : null;

  const handleThumbnail = (event) => {
    const file = event.target.files[0];
    setNewThumbnail(file);
  };

  const handleLink = (event) => {
    const productlink = event.target.value;
    setProductLink(productlink);
  };

  const submit = async () => {
    try {
      const response = await axios.post(
        `${BASE_URL}/update-model-video-link-thumbnail/${variantId}`,
        { newThumbnail, productLink },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Updated successfully", {
        position: "bottom-right",
        autoClose: 5000,
      });
    } catch (error) {
      console.error("Error Updating! :", error);
      toast.error("Error updating !", {
        position: "bottom-right",
        autoClose: 5000,
      });
    }
  };

  return (
    <>
      <div>
        <div className="mt-4">
          <div className="w-full shadow-lg border rounded-2xl bg-white ">
            {linkThumbnail.thumbnail ? (
              <div className="grid grid-cols-2 rounded-lg">
                <div className="flex justify-center ">
                  <img
                    src={`${BASE_URL}/${linkThumbnail.thumbnail}`}
                    alt="thumbnail"
                    className="h-full w-full p-4 rounded-lg object-contain"
                  />
                </div>
                <div className="mt-4 shadow-lg rounded-lg w-full flex">
                  <div className="flex flex-col gap-3 w-full py-8 px-4">
                    <h1 className="text-gray-700 font-semibold flex gap-2">
                      Update Thumbnail
                      <svg
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="w-6 h-6 mb-1 md:mb-0"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                        />
                      </svg>
                    </h1>

                    <input
                      type="file"
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                      onChange={handleThumbnail}
                    />
                    <button
                      className=" bg-green-800 text-white font-bold p-2 rounded-3xl hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      onClick={submit}
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-center font-semibold text-red-600">
                Invalid thumbnail not available.
              </p>
            )}
          </div>

          <div className="mt-4">
            {linkThumbnail.link && embedUrl ? (
              <div className="w-full shadow-lg p-6 border rounded-2xl bg-white ">
                <iframe
                  width="100%"
                  height="auto"
                  src={embedUrl}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg w-full h-80 "
                ></iframe>
                <div className="mt-4 flex gap-3 rounded-md p-2 w-full justify-between items-center">
                  <div className="flex flex-col items-start gap-2 w-full">
                    <input
                      type="text"
                      className="w-full border border-gray-500  outline-none p-2 font-normal rounded-3xl pl-2 "
                      placeholder="Update Video link"
                      onChange={handleLink}
                    />
                  </div>
                  <button
                    onClick={submit}
                    className="bg-pink-200 hover:bg-pink-300 text-white font-bold p-2 rounded-full "
                  >
                    <svg
                      x="0px"
                      y="0px"
                      width="100"
                      height="100"
                      viewBox="0 0 30 30"
                      className="h-8 w-8 "
                    >
                      <path d="M 26.980469 5.9902344 A 1.0001 1.0001 0 0 0 26.292969 6.2929688 L 11 21.585938 L 4.7070312 15.292969 A 1.0001 1.0001 0 1 0 3.2929688 16.707031 L 10.292969 23.707031 A 1.0001 1.0001 0 0 0 11.707031 23.707031 L 27.707031 7.7070312 A 1.0001 1.0001 0 0 0 26.980469 5.9902344 z"></path>
                    </svg>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex font-semibold w-full md:w-100 border rounded-2xl justify-center items-center shadow-lg">
                <h1 className="w-full  p-6 rounded-2xl bg-white">Video Is Not Available</h1>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default VideoLinkAndThumbnail;
