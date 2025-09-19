import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { FaTrashAlt } from "react-icons/fa";
import { toast } from "react-toastify";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const UpdateSpecificationKeys = () => {
  const { Id } = useParams();
  const [specification, setSpecification] = useState(null);
  const [editingKey, setEditingKey] = useState(null);
  const [mainKeyOrder, setMainKeyOrder] = useState([]);
  const [subKeyOrder, setSubKeyOrder] = useState({});
  const [editingSubKeys, setEditingSubKeys] = useState({});
  const [currentEditingMainKey, setCurrentEditingMainKey] = useState(null);

  useEffect(() => {
    const fetchSpecification = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/specification/${Id}`);
        if (response.data[0] && response.data[0].specification) {
          setSpecification(response.data[0]);
          setMainKeyOrder(Object.keys(response.data[0].specification));

          const initialSubKeyOrder = {};
          Object.keys(response.data[0].specification).forEach((mainKey) => {
            initialSubKeyOrder[mainKey] = Object.keys(
              response.data[0].specification[mainKey]
            );
          });
          setSubKeyOrder(initialSubKeyOrder);
        } else {
          setSpecification({});
          setMainKeyOrder([]);
          setSubKeyOrder({});
        }
      } catch (error) {
        console.error("Error Fetching Specification:", error);
        toast.error("Failed to fetch specification");
      }
    };

    fetchSpecification();
  }, [Id]);

  const handleInputChange = (mainKey, subKey, field, value) => {
    setSpecification((prevSpec) => {
      const newSpec = {
        ...prevSpec,
        specification: {
          ...prevSpec.specification,
          [mainKey]: {
            ...prevSpec.specification[mainKey],
            [subKey]: {
              ...prevSpec.specification[mainKey][subKey],
              [field]: value,
            },
          },
        },
      };
      return newSpec;
    });
  };

  const handleMainKeyChange = (oldKey, newKey) => {
    setSpecification((prevSpec) => {
      const newSpec = JSON.parse(JSON.stringify(prevSpec));
      if (newKey.trim() === "") {
        // If the new key is empty, remove the old key
        delete newSpec.specification[oldKey];
      } else if (
        newKey !== oldKey &&
        !newSpec.specification.hasOwnProperty(newKey)
      ) {
        // Only update if the new key is different and doesn't already exist
        newSpec.specification[newKey] = newSpec.specification[oldKey];
        delete newSpec.specification[oldKey];
      }
      return newSpec;
    });

    setMainKeyOrder((prevOrder) =>
      newKey.trim() === ""
        ? prevOrder.filter((key) => key !== oldKey)
        : prevOrder.map((key) => (key === oldKey ? newKey : key))
    );

    setSubKeyOrder((prevOrder) => {
      const newOrder = { ...prevOrder };
      if (newKey.trim() === "") {
        delete newOrder[oldKey];
      } else {
        newOrder[newKey] = newOrder[oldKey];
        delete newOrder[oldKey];
      }
      return newOrder;
    });

    setEditingKey(newKey.trim() === "" ? null : newKey);
  };

  const [editingMainKeys, setEditingMainKeys] = useState({});
  const [editingKeys, setEditingKeys] = useState({});

  const handleEditClick = (mainKey) => {
    setCurrentEditingMainKey(mainKey);
    setEditingMainKeys((prev) => ({ ...prev, [mainKey]: true }));
    setEditingKeys((prev) => ({ ...prev, [mainKey]: mainKey }));
  };

  const handleEditClick2 = (mainKey, subKey) => {
    setEditingSubKeys((prev) => ({
      ...prev,
      [mainKey]: { ...prev[mainKey], [subKey]: true },
    }));
    setEditingKeys((prev) => ({ ...prev, [`${mainKey}-${subKey}`]: subKey }));
  };

  const handleInputBlur = (mainKey) => {
    setEditingMainKeys((prev) => ({ ...prev, [mainKey]: false }));
    handleMainKeyChange(mainKey, editingKeys[mainKey]);
  };

  const deleteMainKey = (mainKey) => {
    setSpecification((prevSpec) => {
      const newSpec = { ...prevSpec };
      delete newSpec.specification[mainKey];
      return newSpec;
    });
    setMainKeyOrder((prevOrder) => prevOrder.filter((key) => key !== mainKey));
    setSubKeyOrder((prevOrder) => {
      const newOrder = { ...prevOrder };
      delete newOrder[mainKey];
      return newOrder;
    });
  };

  const deleteSubKey = (mainKey, subKey) => {
    setSpecification((prevSpec) => {
      const newSpec = { ...prevSpec };
      delete newSpec.specification[mainKey][subKey];
      return newSpec;
    });
    setSubKeyOrder((prevOrder) => ({
      ...prevOrder,
      [mainKey]: prevOrder[mainKey].filter((key) => key !== subKey),
    }));
  };

  const handleSpecificationNameChange = (value) => {
    setSpecification((prevSpec) => ({
      ...prevSpec,
      name: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
  
    const transformedData = {
      category: specification.category?._id || "",
      subcategory: specification.subCategory?._id || "",
      name: specification.name,
      mainKey: mainKeyOrder,
    };
  
    mainKeyOrder.forEach((mainKey, index) => {
      const subKeys = subKeyOrder[mainKey] || [];
      subKeys.forEach((subKey, subIndex) => {
        const subKeyData = specification.specification[mainKey][subKey];
        
        transformedData[`mainKey[${index}][keyName][]`] = transformedData[`mainKey[${index}][keyName][]`] || [];
        transformedData[`mainKey[${index}][keyName][]`].push(subKey);
  
        transformedData[`mainKey[${index}][keyType][]`] = transformedData[`mainKey[${index}][keyType][]`] || [];
        transformedData[`mainKey[${index}][keyType][]`].push(subKeyData.type || "string");
  
        transformedData[`mainKey[${index}][enumOptions][]`] = transformedData[`mainKey[${index}][enumOptions][]`] || [];
        if (subKeyData.type === "enum" && subKeyData.options) {
          transformedData[`mainKey[${index}][enumOptions][]`].push(subKeyData.options.join(','));
        } else {
          transformedData[`mainKey[${index}][enumOptions][]`].push('');
        }
  
        ["isFilter", "isMandatory", "isVariant", "isHighlight"].forEach(prop => {
          transformedData[`mainKey[${index}][${prop}][]`] = transformedData[`mainKey[${index}][${prop}][]`] || [];
          transformedData[`mainKey[${index}][${prop}][]`].push(subKeyData[prop] || false);
        });
      });
    });
  
    try {
      await axios.post(
        `${BASE_URL}/update-specifications/${Id}`,
        transformedData,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      toast.success("Specification updated successfully");
    } catch (error) {
      console.error("Error occurred: ", error);
      toast.error("Failed to update specification");
    }
  };

  if (!specification) {
    return <div>Loading...</div>;
  }

  const addMainKey = () => {
    const newMainKey = `NewKey${
      Object.keys(specification.specification).length + 1
    }`;
    setSpecification((prevSpec) => ({
      ...prevSpec,
      specification: {
        ...prevSpec.specification,
        [newMainKey]: {},
      },
    }));
    setMainKeyOrder((prevOrder) => [...prevOrder, newMainKey]);
    setSubKeyOrder((prevOrder) => ({
      ...prevOrder,
      [newMainKey]: [],
    }));
  };

  const addSubKey = (mainKey) => {
    const newSubKey = `NewSubKey${
      Object.keys(specification.specification[mainKey]).length + 1
    }`;
    setSpecification((prevSpec) => ({
      ...prevSpec,
      specification: {
        ...prevSpec.specification,
        [mainKey]: {
          ...prevSpec.specification[mainKey],
          [newSubKey]: {
            type: "string",
            isFilter: false,
            isMandatory: false,
            isHighlight: false,
            isVariant: false,
          },
        },
      },
    }));
    setSubKeyOrder((prevOrder) => ({
      ...prevOrder,
      [mainKey]: [...(prevOrder[mainKey] || []), newSubKey],
    }));
  };

  const handleSubKeyChange = (mainKey, oldSubKey, newSubKey) => {
    setSpecification((prevSpec) => {
      const newSpec = { ...prevSpec };
      if (
        newSubKey.trim() === "" ||
        newSubKey === oldSubKey ||
        newSpec.specification[mainKey].hasOwnProperty(newSubKey)
      ) {
        return prevSpec;
      }
      newSpec.specification[mainKey] = {
        ...newSpec.specification[mainKey],
        [newSubKey]: {
          ...newSpec.specification[mainKey][oldSubKey],
        },
      };
      delete newSpec.specification[mainKey][oldSubKey];

      return newSpec;
    });

    setSubKeyOrder((prevOrder) => ({
      ...prevOrder,
      [mainKey]: prevOrder[mainKey].map((key) =>
        key === oldSubKey ? newSubKey : key
      ),
    }));
  };

  const handleSubKeyInputBlur = (mainKey, subKey) => {
    setEditingSubKeys((prev) => ({
      ...prev,
      [mainKey]: { ...prev[mainKey], [subKey]: false },
    }));
    handleSubKeyChange(mainKey, subKey, editingKeys[`${mainKey}-${subKey}`]);
  };

  const handleChange = (e, mainKey, subKey = null) => {
    const key = subKey ? `${mainKey}-${subKey}` : mainKey;
    setEditingKeys((prev) => ({ ...prev, [key]: e.target.value }));
  };

  return (
    <div className="w-full">
      <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
        UPDATE SPECIFICATION KEYS
      </h2>
      <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:8 max-sm:mx-2 my-4 shadow-lg p-10">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="border border-black rounded-lg p-2 px-4 shadow-xl flex flex-col gap-1 bg-gray-100">
            <label className="block text-md font-medium text-gray-700">
              Specification Name
              <input
                type="text"
                className="outline-none  text-black p-2 w-full border border-gray-500 rounded-md shadow-sm mt-2"
                value={specification.name}
                onChange={(e) => handleSpecificationNameChange(e.target.value)}
              />
            </label>
            <label className="block text-md font-medium text-gray-700 my-2">
              Category Name
              <input
                type="text"
                className="outline-none text-gray-600 p-2 w-full bg-slate-100 border border-gray-500 rounded-md shadow-sm mt-2"
                value={specification.category?.categoryName}
                readOnly
              />
            </label>
            <label className="block text-md font-medium text-gray-700 my-2">
              Sub Category Name
              <input
                type="text"
                className="outline-none text-gray-600 p-2 w-full bg-slate-100 border border-gray-500 rounded-md shadow-sm mt-2"
                value={specification.subCategory?.subCategoryName}
                readOnly
              />
            </label>
          </div>

          {mainKeyOrder.map((mainKey) => (
            <div
              key={mainKey}
              className="border border-black rounded-lg p-2 sm:px-4 shadow-xl mb-4"
            >
              <div className="mt-4 flex flex-col sm:flex-row items-center">
                <div className="text-lg font-semibold text-gray-900 flex flex-col sm:flex-row sm:items-center flex-grow">
                  <span className="mb-2 sm:mb-0 sm:mr-2">Main Key</span>
                  {editingMainKeys[mainKey] &&
                  currentEditingMainKey === mainKey ? (
                    <input
                      type="text"
                      className="w-full sm:w-1/2 border outline-none border-gray-500 mt-2 sm:mt-0 p-1 pl-2 font-normal rounded-full bg-white transition-all duration-300"
                      value={editingKeys[mainKey] || mainKey}
                      onChange={(e) => handleChange(e, mainKey)}
                      onBlur={() => handleInputBlur(mainKey)}
                    />
                  ) : (
                    <div className="w-60 sm:w-1/2 border outline-none bg-gray-200 border-gray-500 mt-2 sm:mt-0 p-1 pl-2 font-normal rounded-full  transition-all duration-300">
                      {mainKey}
                    </div>
                  )}
                  <div className="mt-2 sm:mt-0 bg-gray-300 sm:ml-2 hover:bg-gray-400 text-gray-800 font-bold py-2 px-2 rounded-full inline-flex items-center w-full sm:w-auto justify-center sm:justify-start transition-all duration-300">
                    <svg
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-6 h-6 cursor-pointer"
                      onClick={() => handleEditClick(mainKey)}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                      />
                    </svg>
                  </div>
                </div>

                <div className="flex items-center mt-2 gap-4 mr-5 sm:mt-0 sm:ml-2">
                  <button
                    type="button"
                    className="p-2 w-44 sm:w-auto ml-5 bg-green-600 hover:bg-green-800 text-white font-bold rounded-full mt-2 sm:mt-0"
                    onClick={() => addSubKey(mainKey)}
                  >
                    Add Subkey
                  </button>
                  <button
                    type="button"
                    className="p-3 bg-white border border-slate-400 hover:shadow-xl text-red-500 font-bold rounded-full hover:bg-slate-200 flex items-center justify-center mt-2 md:mt-0"
                    onClick={() => deleteMainKey(mainKey)}
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              </div>
              <div className="mt-2 gap-x-4 gap-y-2 pt-2 bg-gray-100 rounded-lg">
                {subKeyOrder[mainKey]?.map((subKey) => {
                  const properties =
                    specification.specification[mainKey][subKey];
                  return (
                    <div
                      key={subKey}
                      className="border-b border-gray-300 py-3 shadow-sm mb-2 mx-3 px-2"
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center mb-2">
                        {editingSubKeys[mainKey]?.[subKey] &&
                        currentEditingMainKey === mainKey ? (
                          <input
                            value={
                              editingKeys[`${mainKey}-${subKey}`] || subKey
                            }
                            onChange={(e) => handleChange(e, mainKey, subKey)}
                            onBlur={() =>
                              handleSubKeyInputBlur(mainKey, subKey)
                            }
                            className="mr-2 w-full outline-none border border-gray-500 mt-2 sm:mt-0 p-1 pl-2 font-normal rounded-md bg-white transition-all duration-300"
                          />
                        ) : (
                          <span className="mr-2 w-full outline-none border border-gray-500 mt-2 sm:mt-0 p-1 pl-2 font-normal rounded-md bg-gray-200 transition-all duration-300">
                            {subKey}
                          </span>
                        )}

                        <div
                          className="mt-2 sm:mt-0 bg-gray-300 sm:ml-2 hover:bg-gray-400 text-gray-800 font-bold py-2 px-2 rounded-full inline-flex items-center w-full sm:w-auto justify-center sm:justify-start transition-all duration-300"
                          onClick={() => handleEditClick2(mainKey, subKey)}
                        >
                          <svg
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="w-6 h-6 cursor-pointer"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                            />
                          </svg>
                        </div>

                        <button
                          type="button"
                          className="p-2.5 w-full sm:w-auto ml-0 sm:ml-2 bg-white border border-slate-400 hover:shadow-xl text-red-500 font-bold rounded-full hover:bg-slate-200 flex items-center justify-center mt-2 sm:mt-0"
                          onClick={() => deleteSubKey(mainKey, subKey)}
                        >
                          <FaTrashAlt />
                        </button>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2 overflow-y-auto scrollbar-thin items-start sm:items-center scrollbar-thumb-gray-400 scrollbar-track-gray-200 text-sm font-medium">
                        <select
                          className="p-1 outline-none px-2 border bg-slate-300 rounded-md mb-4 sm:mb-0"
                          value={properties?.type || ""}
                          onChange={(e) =>
                            handleInputChange(
                              mainKey,
                              subKey,
                              "type",
                              e.target.value
                            )
                          }
                        >
                          <option value="string">String</option>
                          <option value="bool">Boolean</option>
                          <option value="int">Integer</option>
                          <option value="double">Double</option>
                          <option value="enum">Enum</option>
                        </select>
                        {properties?.type === "enum" && (
                          <input
                            type="text"
                            className="form-input ml-0 border sm:ml-3 outline-none mt-0 mb-2 sm:mt-2 w-full sm:w-40 p-1.5 rounded mr-3"
                            placeholder="Enum Options (comma separated)"
                            value={properties.options?.join(", ")}
                            onChange={(e) =>
                              handleInputChange(
                                mainKey,
                                subKey,
                                "options",
                                e.target.value.split(", ")
                              )
                            }
                          />
                        )}
                        {[
                          "isFilter",
                          "isMandatory",
                          "isHighlight",
                          "isVariant",
                        ].map((prop) => (
                          <label
                            key={prop}
                            className="flex items-center text-lg font-medium text-gray-700 mr-4 mb-4 sm:mb-0"
                          >
                            {prop.replace("is", "Is")}
                            <input
                              type="checkbox"
                              className="ml-2 h-5 w-5 rounded-2xl"
                              checked={properties?.[prop] || false}
                              onChange={(e) =>
                                handleInputChange(
                                  mainKey,
                                  subKey,
                                  prop,
                                  e.target.checked
                                )
                              }
                            />
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="flex flex-col sm:flex-row gap-2 items-center border p-4 rounded-xl ">
            <h2 className="font-semibold text-center sm:text-left">
              Specification Details
            </h2>
            <button
              type="button"
              className="bg-green-600 p-2 w-full sm:w-auto hover:bg-green-800 text-white font-bold rounded-full mb-2 sm:mb-0 sm:ml-2"
              onClick={addMainKey}
            >
              Add Main Key
            </button>
          </div>
        </form>
        <div className="w-full flex justify-end mt-8">
          <button
            type="submit"
            className="ml-0 w-full   p-2 px-16 bg-green-600 hover:bg-green-800 text-white font-bold rounded-lg mt-2 md:mt-0 "
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateSpecificationKeys;
