import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
const BASE_URL = import.meta.env.VITE_BASE_URL;

const AddModel = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState("");

  const [subcategories, setSubCategories] = useState([]);
  const [selectedSubCat, setSelectedSubCat] = useState("");
  const [type, setType] = useState("");

  const [specification, setSpecification] = useState([]);
  const [selectedSpec, setSelectedSpec] = useState("");

  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [mop, setMop] = useState("");
  const [colorCode, setColorCode] = useState("");

  const [selectedImages, setSelectedImages] = useState([]);
  const [thumbnailImg, setThumbnailImg] = useState(null);

  const [brandNames, setBrandNames] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("");

  const [specifications, setSpecifications] = useState(null);

  const [productLink, setProductLink] = useState("");

  const [shipping, setShipping] = useState({
    weight: 0,
    dimensions: {
      length: 0,
      height: 0,
      breadth: 0,
    },
  });

  const handleInputChange = (e, category, specName) => {
    const { value } = e.target;
    setSpecifications((prevSpecs) => ({
      ...prevSpecs,
      [category]: {
        ...prevSpecs[category],
        [specName]: {
          ...prevSpecs[category][specName],
          title: value,
        },
      },
    }));
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/categories-for-adding-model`
        );
        setCategories(response.data);
      } catch (error) {
        console.error("Error Fetching categories: ", error);
      }
    };

    const fetchBrands = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/brands`);
        setBrandNames(response.data);
      } catch (error) {
        console.error("Error Fetching brands: ", error);
      }
    };

    fetchBrands();
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchSpecifications = async () => {
      if (!selectedSpec) return;

      try {
        const response = await axios.get(
          `${BASE_URL}/specification/${selectedSpec}`
        );
        const specs = response.data[0].specification;
        const initializedSpecs = {};

        Object.entries(specs).forEach(([category, categorySpecs]) => {
          initializedSpecs[category] = {};
          Object.entries(categorySpecs).forEach(([specName, spec]) => {
            initializedSpecs[category][specName] = {
              ...spec,
              title: spec.type === "bool" ? "No" : "",
            };
          });
        });

        setSpecifications(initializedSpecs);
      } catch (error) {
        console.error("Error fetching specifications: ", error);
      }
    };

    fetchSpecifications();
  }, [selectedSpec]);

  useEffect(() => {
    const fetchSubCategories = async () => {
      if (!selectedCat) {
        setSubCategories([]);
        return;
      }

      try {
        const response = await axios.get(
          `${BASE_URL}/find-subcategories-according-category/${selectedCat}`
        );
        setSubCategories(response.data);
      } catch (error) {
        console.error("Error Fetching subcategories: ", error);
      }
    };

    fetchSubCategories();
  }, [selectedCat]);

  const handleCheckboxChange = (e, category, specName) => {
    setSpecifications((prevSpecs) => ({
      ...prevSpecs,
      [category]: {
        ...prevSpecs[category],
        [specName]: {
          ...prevSpecs[category][specName],
          title: e.target.checked ? "Yes" : "No",
        },
      },
    }));
  };

  const submitForm = async () => {
    try {
      if (
        !productName ||
        !colorCode ||
        !thumbnailImg ||
        !selectedImages.length
      ) {
        return toast.error("Please fill all the information", {
          position: "top-right",
          autoClose: 5000,
        });
      }

      const formDataToSend = new FormData();
      formDataToSend.append("productName", productName.trim());
      formDataToSend.append("mrp", price);
      formDataToSend.append("mop", mop);
      formDataToSend.append("productLink", productLink.trim());
      formDataToSend.append("colorCode", colorCode.trim());
      formDataToSend.append("isActive", true);
      formDataToSend.append("type", type);
      formDataToSend.append("properties.category", selectedCat);
      formDataToSend.append("properties.subcategory", selectedSubCat);
      formDataToSend.append("properties.vertical", selectedSpec);
      formDataToSend.append("properties.brand", selectedBrand);
      formDataToSend.append("thumbnail", thumbnailImg);
      formDataToSend.append("shipping.weight", shipping.weight);
      formDataToSend.append(
        "shipping.dimensions.length",
        shipping.dimensions.length
      );
      formDataToSend.append(
        "shipping.dimensions.height",
        shipping.dimensions.height
      );
      formDataToSend.append(
        "shipping.dimensions.breadth",
        shipping.dimensions.breadth
      );

      selectedImages.forEach((image) => {
        formDataToSend.append("photo", image);
      });

      if (specifications) {
        Object.entries(specifications).forEach(([category, specs]) => {
          Object.entries(specs).forEach(([specName, spec]) => {
            const value = spec.title !== undefined ? spec.title : "";
            formDataToSend.append(
              `specification.${category}.${specName}.title`,
              value
            );
            formDataToSend.append(
              `specification.${category}.${specName}.isVariant`,
              spec.isVariant
            );
            formDataToSend.append(
              `specification.${category}.${specName}.isFilter`,
              spec.isFilter
            );
            formDataToSend.append(
              `specification.${category}.${specName}.isMandatory`,
              spec.isMandatory
            );
            formDataToSend.append(
              `specification.${category}.${specName}.isHighlight`,
              spec.isHighlight
            );
          });
        });
      }

      console.log("DATA :::::", [...formDataToSend.entries()]);
      const response = await axios.post(
        `${BASE_URL}/add-model`,
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Product added successfully!", {
        position: "bottom-right",
        autoClose: 5000,
      });

      // Reset state after successful submission
      setProductName("");
      setPrice("");
      setMop("");
      setColorCode("");
      setSelectedCat("");
      setSelectedSubCat("");
      setSelectedBrand("");
      setSelectedImages([]);
      setThumbnailImg(null);
      setProductLink("");
      setSpecifications(null);
    } catch (error) {
      if (error.response && error.response.status === 413) {
        toast.error("Image sizes should be less than 1 MB");
      } else {
        toast.error("Failed to add model!", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }
    }
  };

  const fetchSpecificationsByCategory = async (categoryId) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/specification/${categoryId}`
      );
      setSpecification(response.data);
    } catch (error) {
      console.error("Error Fetching specifications: ", error);
    }
  };

  useEffect(() => {
    if (selectedCat) {
      fetchSpecificationsByCategory(selectedCat);
    }
  }, [selectedCat]);

  const handleSubmitThumbnail = (event) => {
    const file = event.target.files[0];
    setThumbnailImg(file);
  };

  const handleFileInputChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedImages((prevImages) => [...prevImages, ...files]);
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

  return (
    <>
      <div>
        <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
          ADD MODEL
        </h2>
        <div className="bg-gray-200 rounded-lg md:mx-4 lg:mx-6 max-xl:8 my-4 max-sm:mx-2 shadow-lg p-6 ">
          <div className="flex flex-col gap-4 p-3 mt-3 rounded-lg">
            <div className="">
              <div className="flex flex-col gap-2">
                <h2 className="font-medium">Model Name</h2>
                <input
                  type="text"
                  className="border border-gray-300 p-2 pl-2 outline-none rounded-lg"
                  value={productName}
                  onChange={(e) => {
                    setProductName(e.target.value);
                  }}
                />

                <h2 className="font-medium">Model MRP</h2>
                <input
                  type="number"
                  value={price}
                  placeholder="Enter Numeric value..."
                  onChange={(e) => {
                    const value = e.target.value;
                    setPrice(value === "" ? "" : Math.max(0, Number(value)));
                  }}
                  className="border border-gray-300 p-2 pl-2 outline-none rounded-lg"
                  required
                />

                <h2 className="font-medium">Model MOP</h2>
                <input
                  type="number"
                  value={mop}
                  placeholder="Enter Numeric value..."
                  onChange={(e) => {
                    const value = e.target.value;
                    setMop(value === "" ? "" : Math.max(0, Number(value)));
                  }}
                  className="border border-gray-300 p-2 pl-2 outline-none rounded-lg"
                  required
                />
              </div>

              <div className="space-y-4 mt-4">
                {/* Weight */}
                <div>
                  <label
                    htmlFor="weight"
                    className="block font-medium text-gray-900"
                  >
                    Weight (grams)
                  </label>
                  <input
                    type="number"
                    id="weight"
                    name="weight"
                    min="0"
                    step="0.01"
                    placeholder="Enter weight in kg"
                    className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    value={shipping.weight}
                    onChange={(e) =>
                      setShipping({
                        ...shipping,
                        weight: Number(e.target.value),
                      })
                    }
                  />
                </div>

                {/* Dimensions */}
                <div>
                  <label className="block font-medium text-gray-900 mb-1">
                    Dimensions
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Length */}
                    <div>
                      <label className="text-sm">Length (mm)</label>
                      <input
                        type="number"
                        min="0"
                        id="length"
                        placeholder="Length"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        value={shipping.dimensions.length}
                        onChange={(e) =>
                          setShipping({
                            ...shipping,
                            dimensions: {
                              ...shipping.dimensions,
                              length: Number(e.target.value),
                            },
                          })
                        }
                      />
                    </div>

                    {/* Height */}
                    <div>
                      <label className="text-sm">Height (mm)</label>
                      <input
                        type="number"
                        min="0"
                        id="height"
                        placeholder="Height"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        value={shipping.dimensions.height}
                        onChange={(e) =>
                          setShipping({
                            ...shipping,
                            dimensions: {
                              ...shipping.dimensions,
                              height: Number(e.target.value),
                            },
                          })
                        }
                      />
                    </div>

                    {/* Breadth */}
                    <div>
                      <label className="text-sm">Breadth (mm)</label>
                      <input
                        type="number"
                        min="0"
                        id="breadth"
                        placeholder="Breadth"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        value={shipping.dimensions.breadth}
                        onChange={(e) =>
                          setShipping({
                            ...shipping,
                            dimensions: {
                              ...shipping.dimensions,
                              breadth: Number(e.target.value),
                            },
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-6 lg:gap-8">
                <div className="flex flex-col gap-2">
                  <h2 className="font-medium">Color Code</h2>
                  <input
                    type="text"
                    className="border border-gray-300 p-2 pl-2 outline-none rounded-lg"
                    placeholder="Without '#'"
                    value={colorCode}
                    onChange={(e) => {
                      setColorCode(e.target.value);
                    }}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="font-medium">Select Category</h2>
                  <select
                    value={selectedCat}
                    onChange={(e) => {
                      setSelectedCat(e.target.value);
                    }}
                    className="border p-2 border-gray-300 outline-none rounded-lg"
                  >
                    <option value="">Select category</option>
                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.categoryName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2 w-full md:w-auto lg:w-60 max-w-full md:max-w-md lg:max-w-xs">
                  <h2 className="text-md font-medium">Select sub-category</h2>
                  <select
                    value={selectedSubCat}
                    onChange={(e) => {
                      setSelectedSubCat(e.target.value);
                      const selectedOption = subcategories.find(
                        (subcategory) => subcategory._id === e.target.value
                      );
                      setType(selectedOption.subCategoryName);
                    }}
                    className="border p-2 border-gray-300 outline-none rounded-lg"
                  >
                    <option disabled value="">
                      Select sub-category
                    </option>
                    {subcategories.map((subcategory) => (
                      <option key={subcategory._id} value={subcategory._id}>
                        {subcategory.subCategoryName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="font-medium">Select a Brand</h2>
                  <select
                    value={selectedBrand}
                    onChange={(e) => {
                      setSelectedBrand(e.target.value);
                    }}
                    className="border p-2 border-gray-300 outline-none rounded-lg"
                  >
                    <option value="">Select a Brand</option>
                    {brandNames.map((brand) => (
                      <option key={brand._id} value={brand._id}>
                        {brand.brandName}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="font-medium">Select Specification</h2>
                  <select
                    value={selectedSpec}
                    onChange={(e) => setSelectedSpec(e.target.value)}
                    className="border p-2 outline-none border-gray-300 rounded-lg"
                  >
                    {specification.length === 0 ? (
                      <option value="">No specifications available</option>
                    ) : (
                      <>
                        <option value="">Select specification</option>
                        {specification.map((spec) => (
                          <option key={spec._id} value={spec._id}>
                            {spec.name}
                          </option>
                        ))}
                      </>
                    )}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2 mt-4">
                <h2 className="font-medium">Model Video Link</h2>
                <input
                  type="text"
                  className="border border-gray-300 p-2 pl-2 outline-none rounded-lg"
                  value={productLink}
                  onChange={(e) => {
                    setProductLink(e.target.value);
                  }}
                />
              </div>

              <div className="flex gap-2 p-2 items-center rounded mt-5">
                <h2 className="font-medium">Select Thumbnail Image</h2>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleSubmitThumbnail}
                />
              </div>

              <div className="flex flex-col gap-2 p-2 rounded mt-5">
                <div className="flex items-center gap-2">
                  <h2 className="font-medium">Select Product Images</h2>{" "}
                  <span>[Select images in sequence]</span>
                  <button
                    onClick={addImageInput}
                    className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 bg-white p-4 rounded-lg">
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
            </div>
          </div>
          {specifications && (
            <form id="dynamicForm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8 rounded mt-6 p-2">
                {Object.entries(specifications).map(([category, specs]) => (
                  <div
                    className="border border-gray-400 rounded-lg p-4"
                    key={category}
                  >
                    <h4 className="bg-gray-100 p-2 pl-3 rounded-lg mb-4 font-medium">
                      {category}
                    </h4>
                    {Object.entries(specs).map(([specName, spec]) => (
                      <div
                        key={specName}
                        className="flex flex-col md:flex-row mb-3"
                      >
                        <label
                          htmlFor={specName}
                          className="form-label ml-2 md:w-60 mb-1 md:mb-0"
                        >
                          {specName}
                        </label>
                        {spec.type === "enum" ? (
                          <select
                            className="form-select outline-none border rounded p-2 w-full md:ml-2"
                            id={specName}
                            name={`specification.${category}.${specName}.title`}
                            required={spec.isMandatory}
                            value={spec.title}
                            onChange={(e) =>
                              handleInputChange(e, category, specName)
                            }
                          >
                            <option value="" disabled>
                              Select {specName}
                            </option>
                            {spec.options.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        ) : spec.type === "bool" ? (
                          <div className="form-check flex border p-2 w-full rounded-lg ml-2 justify-start">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              id={specName}
                              name={`specification.${category}.${specName}.title`}
                              required={spec.isMandatory}
                              checked={spec.title === "Yes"}
                              onChange={(e) =>
                                handleCheckboxChange(e, category, specName)
                              }
                            />
                            <label
                              className="form-check-label ml-2"
                              htmlFor={specName}
                            >
                              Yes
                            </label>
                          </div>
                        ) : (
                          <input
                            type={
                              spec.type === "int" || spec.type === "double"
                                ? "number"
                                : "text"
                            }
                            className="form-control border border-gray-300 p-2 pl-2 outline-none rounded-lg w-full md:ml-2"
                            id={specName}
                            name={`specification.${category}.${specName}.title`}
                            required={spec.isMandatory}
                            value={spec.title}
                            onChange={(e) =>
                              handleInputChange(e, category, specName)
                            }
                          />
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  className="mt-4 w-full sm:w-auto p-2 md:pl-10 md:pr-10 lg:pl-20 lg:pr-20 bg-green-600 hover:bg-green-800 text-white font-bold rounded-full"
                  onClick={submitForm}
                >
                  Submit
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
};

export default AddModel;
