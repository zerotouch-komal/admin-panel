import React, { useState, useEffect } from "react";
import axios from "axios";
const BASE_URL = import.meta.env.VITE_BASE_URL;

export const Filter = ({ type, onSpecificationsChange }) => {
  const [specification, setSpecification] = useState({});
  const [editedSpecifications, setEditedSpecifications] = useState({});

  useEffect(() => {
    const fetchSpecification = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/specificationByType/${type}`
        );
        setSpecification(response.data);
      } catch (error) {
        console.error("Error Fetching Specification keys:", error);
      }
    };

    fetchSpecification();
  }, [type]);

  const handleInputChange = (e, category, specName) => {
    const { value } = e.target;

    const newSpecs = {
      ...editedSpecifications,
      [specName]: { title: value },
    };

    setEditedSpecifications(newSpecs);
    onSpecificationsChange(newSpecs);
  };

  const handleCheckboxChange = (e, category, specName) => {
    const newSpecs = {
      ...editedSpecifications,
      [specName]: { title: e.target.checked ? "Yes" : "No" },
    };

    setEditedSpecifications(newSpecs);
    onSpecificationsChange(newSpecs);
  };

  return (
    <div className="mt-4">
      {specification?.specification && (
        <form>
          {Object.entries(specification?.specification).map(
            ([category, specs]) => {
              const filteredSpecs = Object.entries(specs).filter(
                ([specName, spec]) => spec.isFilter === true && spec.isVariant
              );
              return (
                filteredSpecs.length > 0 && (
                  <div className="rounded-2xl border p-2 w-full" key={category}>
                    <div className="relative group">
                      <h4 className="bg-gray-100 p-2 pl-3 rounded-lg mb-4 font-medium">
                        Filter Values
                      </h4>
                      <div className="absolute right-0 bottom-full mb-1 hidden group-hover:block bg-gray-400 text-white text-xs rounded-2xl py-1 px-2 whitespace-no-wrap">
                        {category}
                      </div>
                    </div>
                    {filteredSpecs.map(([specName, spec]) => (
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
                            className="form-select font-normal outline-none border rounded-xl p-2 w-full md:ml-2"
                            id={specName}
                            name={`specification.${category}.${specName}.title`}
                            required={spec.isMandatory}
                            value={editedSpecifications[specName]?.title || ""}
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
                          <div className="form-check font-normal flex border p-2 w-full rounded-lg ml-2 justify-start">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              id={specName}
                              name={`specification.${category}.${specName}.title`}
                              required={spec.isMandatory}
                              checked={
                                editedSpecifications[specName]?.title === "Yes"
                              }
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
                            className="form-control border font-normal border-gray-300 p-2 pl-2 outline-none rounded-lg w-full md:ml-2"
                            id={specName}
                            name={`specification.${category}.${specName}.title`}
                            required={spec.isMandatory}
                            value={editedSpecifications[specName]?.title || ""}
                            onChange={(e) =>
                              handleInputChange(e, category, specName)
                            }
                          />
                        )}
                      </div>
                    ))}
                  </div>
                )
              );
            }
          )}
        </form>
      )}
    </div>
  );
};
