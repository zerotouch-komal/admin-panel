import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { fetchBrands, fetchModelData } from "../../utilities/Utilities";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const UpdateModel = () => {
  const { ModelId } = useParams();
  const [brandNames, setBrandNames] = useState([]);
  const [modelData, setModelData] = useState({
    productName: "",
    selectedBrand: "",
    specificationKeys: "",
    selectedSpec: {},
  });

  const [filter, setFilter] = useState({});
  const [shipping, setShipping] = useState({
    weight: 0,
    dimensions: {
      length: 0,
      height: 0,
      breadth: 0,
    },
  });

  console.log(
    "MODELDATA",
    modelData,
    " FILTER ",
    filter,
    " shipping : ",
    shipping
  );

  useEffect(() => {
    const fetchData = async () => {
      const brands = await fetchBrands();
      setBrandNames(brands);

      if (ModelId) {
        const data = await fetchModelData(ModelId);

        setModelData({
          productName: data.product.productName,
          selectedBrand: data.properties?.brand || "",
          specificationKeys: data.properties?.vertical || "",
          selectedSpec: data.specification?.specification || {},
        });
      }
    };

    fetchData();
  }, [ModelId]);

  const handleInputChange = (e, category, specName, isFilter) => {
    const { value, type, checked } = e.target;

    if (isFilter) {
      setFilter((prevFilter) => ({
        ...prevFilter,
        [specName]: value,
      }));
      return;
    }

    setModelData((prevModelData) => {
      const updatedSpec = {
        ...prevModelData.selectedSpec,
        [category]: {
          ...prevModelData.selectedSpec[category],
          [specName]: type === "checkbox" ? (checked ? "Yes" : "No") : value,
        },
      };

      return {
        ...prevModelData,
        selectedSpec: updatedSpec,
      };
    });
  };

  const submitForm = async () => {
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("productName", modelData.productName);
      formDataToSend.append("properties.brand", modelData.selectedBrand);

      formDataToSend.append(
        "specification",
        JSON.stringify(modelData.selectedSpec)
      );
      formDataToSend.append("filter", JSON.stringify(filter));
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

      const response = await axios.post(
        `${BASE_URL}/update-model2/${ModelId}`,
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      toast.success("Product updated successfully!", {
        position: "bottom-right",
        autoClose: 5000,
      });
    } catch (error) {
      console.error("Error submitting data:", error);
      toast.error("Failed to update product!", {
        position: "bottom-right",
        autoClose: 5000,
      });
    }
  };

  if (!modelData.selectedSpec) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div>
        <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
          UPDATE MODEL
        </h2>
        <div className="bg-gray-200 rounded-lg md:mx-4 lg:mx-6 max-xl:8 my-4 max-sm:mx-2 shadow-lg p-6 ">
          {(!ModelId || (ModelId && modelData.selectedSpec)) && (
            <form id="dynamicForm">
              <div className="flex flex-col gap-4 p-3 mt-3 rounded-lg">
                <div className="flex flex-col gap-2">
                  <h2 className="font-medium">Model Name</h2>
                  <input
                    type="text"
                    className="border border-gray-300 p-2 pl-2 outline-none rounded-lg"
                    value={modelData.productName}
                    onChange={(e) => {
                      setModelData({
                        ...modelData,
                        productName: e.target.value,
                      });
                    }}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="font-medium">Select a Brand</h2>
                  <select
                    value={modelData.selectedBrand}
                    onChange={(e) => {
                      setModelData({
                        ...modelData,
                        selectedBrand: e.target.value,
                      });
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

                <div className="space-y-4">
                  {/* Weight */}
                  <div>
                    <label
                      htmlFor="weight"
                      className="block  font-medium text-gray-900"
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
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8 rounded mt-6 p-2">
                {modelData.specificationKeys?.specification &&
                  Object.entries(modelData.specificationKeys.specification).map(
                    ([category, specs]) => (
                      <div
                        className="border border-gray-400 rounded-lg p-4"
                        key={category}
                      >
                        <h4 className="bg-gray-100 p-2 pl-3 rounded-lg mb-4 font-medium">
                          {category}
                        </h4>
                        {Object.entries(specs).map(([specName, spec]) => {
                          if (spec.isVariant) {
                            return null;
                          }

                          const specValue = spec.isFilter
                            ? filter[specName] || ""
                            : modelData.selectedSpec?.[category]?.[specName] ||
                              "";

                          return (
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
                                  value={specValue}
                                  onChange={(e) =>
                                    handleInputChange(
                                      e,
                                      category,
                                      specName,
                                      spec.isFilter
                                    )
                                  }
                                >
                                  <option value="" disabled>
                                    Select {specName}
                                  </option>
                                  {spec.options?.map((option) => (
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
                                    checked={specValue === "Yes"}
                                    onChange={(e) =>
                                      handleInputChange(
                                        e,
                                        category,
                                        specName,
                                        spec.isFilter
                                      )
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
                                    spec.type === "int" ||
                                    spec.type === "double"
                                      ? "number"
                                      : "text"
                                  }
                                  className="form-control border border-gray-300 p-2 pl-2 outline-none rounded-lg w-full md:ml-2"
                                  id={specName}
                                  name={`specification.${category}.${specName}.title`}
                                  value={specValue} // Control the input value based on isFilter
                                  onChange={(e) =>
                                    handleInputChange(
                                      e,
                                      category,
                                      specName,
                                      spec.isFilter
                                    )
                                  }
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )
                  )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  className="w-full mt-4 p-2 md:pl-10 md:pr-10 lg:pl-20 lg:pr-20 bg-green-600 hover:bg-green-800 text-white font-bold rounded"
                  onClick={submitForm}
                >
                  Update
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
};

export default UpdateModel;
