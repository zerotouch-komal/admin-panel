// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { useNavigate } from "react-router-dom";
// const BASE_URL = import.meta.env.VITE_BASE_URL;
// import { useParams } from "react-router-dom";
// import { FaSort, FaTrashAlt, FaEllipsisV } from "react-icons/fa";

// function UpdateSpecificationKeys() {
//   const { Id } = useParams();

//   const [specification, setSpecification] = useState({});
//   const [specificationName, setSpecificationName] = useState("");

//   useEffect(() => {
//     const fetchSpecification = async () => {
//       try {
//         const response = await axios.get(`${BASE_URL}/specification/${Id}`);
//         setSpecification(response.data[0]);
//         setSpecificationName(response.data[0].name || "");
//       } catch (error) {
//         console.error("Error Fetching categories: ", error);
//       }
//     };
//     fetchSpecification();
//   }, []);

//   const [mainKeys, setMainKeys] = useState([
//     {
//       name: "",
//       keyNames: [
//         {
//           keyName: "",
//           keyType: "string",
//           enumOptions: "",
//           isFilter: false,
//           isMandatory: false,
//           isVariant: false,
//           isHighlight: false,
//         },
//       ],
//     },
//   ]);

//   const addMainKey = () => {
//     setMainKeys((prevMainKeys) => [
//       ...prevMainKeys,
//       {
//         name: "",
//         keyNames: [
//           {
//             keyName: "",
//             keyType: "string",
//             enumOptions: "",
//             isFilter: false,
//             isMandatory: false,
//             isVariant: false,
//             isHighlight: false,
//           },
//         ],
//       },
//     ]);
//   };

//   const addKeyName = (mainKeyIndex) => {
//     const updatedMainKeys = [...mainKeys];
//     updatedMainKeys[mainKeyIndex].keyNames.push({
//       keyName: "",
//       keyType: "string",
//       enumOptions: "",
//       isFilter: false,
//       isMandatory: false,
//       isVariant: false,
//       isHighlight: false,
//     });
//     setMainKeys(updatedMainKeys);
//   };

//   const deleteMainKey = (mainKeyIndex) => {
//     setMainKeys((prevMainKeys) => {
//       if (prevMainKeys.length === 1) {
//         return prevMainKeys;
//       }
//       const updatedMainKeys = [...prevMainKeys];
//       updatedMainKeys.splice(mainKeyIndex, 1);
//       return updatedMainKeys;
//     });
//   };

//   const deleteKeyName = (mainKeyIndex, keyIndex) => {
//     setMainKeys((prevMainKeys) => {
//       const updatedMainKeys = JSON.parse(JSON.stringify(prevMainKeys));
//       if (updatedMainKeys[mainKeyIndex].keyNames.length === 1) {
//         console.warn("Cannot delete the only keyName in the list.");
//         return updatedMainKeys;
//       }
//       if (
//         keyIndex >= 0 &&
//         keyIndex < updatedMainKeys[mainKeyIndex].keyNames.length
//       ) {
//         updatedMainKeys[mainKeyIndex].keyNames.splice(keyIndex, 1);
//       } else {
//         console.error("Invalid keyIndex:", keyIndex);
//       }
//       return updatedMainKeys;
//     });
//   };

//   const handleInputChange = (mainKeyIndex, keyIndex, field, value) => {
//     setMainKeys((prevMainKeys) => {
//       const updatedMainKeys = [...prevMainKeys];
//       updatedMainKeys[mainKeyIndex].keyNames[keyIndex][field] = value;
//       return updatedMainKeys;
//     });
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     try {
//       const requestBody = {};
//       requestBody["category"] = specification.category._id;
//       requestBody["subcategory"] = specification.subCategory._id;
//       requestBody["name"] = specificationName.trim();
//       mainKeys.forEach((mainKey, index) => {
//         if (!requestBody[`mainKey`]) {
//           requestBody[`mainKey`] = [];
//         }
//         requestBody[`mainKey`].push(mainKey.name.trim());
//         mainKey.keyNames.forEach((keyName, keyIndex) => {
//           if (!requestBody[`mainKey[${index}][keyName][]`]) {
//             requestBody[`mainKey[${index}][keyName][]`] = [];
//             requestBody[`mainKey[${index}][keyType][]`] = [];
//             requestBody[`mainKey[${index}][enumOptions][]`] = [];
//             requestBody[`mainKey[${index}][isFilter][]`] = [];
//             requestBody[`mainKey[${index}][isMandatory][]`] = [];
//             requestBody[`mainKey[${index}][isVariant][]`] = [];
//             requestBody[`mainKey[${index}][isHighlight][]`] = [];
//           }
//           requestBody[`mainKey[${index}][keyName][]`].push(keyName.keyName.trim());
//           requestBody[`mainKey[${index}][keyType][]`].push(keyName.keyType);
//           requestBody[`mainKey[${index}][enumOptions][]`].push(
//             keyName.enumOptions || ""
//           );
//           requestBody[`mainKey[${index}][isFilter][]`].push(keyName.isFilter);
//           requestBody[`mainKey[${index}][isMandatory][]`].push(
//             keyName.isMandatory
//           );
//           requestBody[`mainKey[${index}][isVariant][]`].push(keyName.isVariant);
//           requestBody[`mainKey[${index}][isHighlight][]`].push(
//             keyName.isHighlight
//           );
//         });
//       });

//       console.log("requestBody", requestBody);

//       const response = await axios.post(`${BASE_URL}/update-specifications/${Id}`, JSON.stringify(requestBody), {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });

//       toast.success("Specification added successfully !", {
//         position: "bottom-right",
//         autoClose: 5000,
//       });

//       if (!response.ok) {
//         throw new Error("Failed to submit data");
//       }
//     } catch (error) {
//       console.error("Error:", error.message);
//       toast.error("Failed to add Specification!", {
//         position: "bottom-right",
//         autoClose: 5000,
//       });
//     }
//   };

//   const handleNameChange = (e) => {
//     setSpecificationName(e.target.value);
//   };

//   return (
//     <>
//       <div className="w-full ">
//         <h2 className="text-md text-gray-400 font-semibold ml-10 mt-14">
//           UPDATE SPECIFICATION KEYS
//         </h2>
//         <div className="bg-white rounded-lg md:mx-4 lg:mx-6 max-xl:8 max-sm:mx-2 my-4 shadow-lg p-6">
//           <form onSubmit={handleSubmit}>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
//               <div className="flex flex-col gap-2">
//                 <h2 className="text-md font-medium">Specification Name</h2>
//                 <input
//                   type="text"
//                   className="border border-gray-300 p-2 pl-2 outline-none rounded-lg focus:ring-1 focus:ring-cyan-400"
//                   value={specificationName}
//                   onChange={handleNameChange}
//                 />
//               </div>

//               <div className="flex flex-col gap-2 w-full md:w-auto lg:w-60 max-w-full md:max-w-md lg:max-w-xs">
//                 <h2 className="text-md font-medium">Category</h2>
//                 <input
//                   type="text"
//                   className="border border-gray-300 p-2 pl-2 outline-none rounded-lg focus:ring-1 focus:ring-cyan-400"
//                   value={
//                     specification.category?.categoryName
//                       ? specification.category.categoryName
//                       : "Category is Not Available!"
//                   }
//                   readOnly
//                 />
//               </div>

//               <div className="flex flex-col gap-2 w-full md:w-auto lg:w-60 max-w-full md:max-w-md lg:max-w-xs">
//                 <h2 className="text-md font-medium">Sub-Category</h2>
//                 <input
//                   type="text"
//                   className="border border-gray-300 p-2 pl-2 outline-none rounded-lg focus:ring-1 focus:ring-cyan-400"
//                   value={
//                     specification.subCategory?.subCategoryName
//                       ? specification.subCategory.subCategoryName
//                       : "Category is Not Available!"
//                   }
//                   readOnly
//                 />
//               </div>
//             </div>
//             {mainKeys.map((mainKey, mainKeyIndex) => (
//               <div
//                 key={mainKeyIndex}
//                 className="bg-customBgColor border border-gray-400  shadow-lg rounded-lg p-4 mb-4 mt-5 gap-2 scrollbar overflow-auto"
//               >
//                 <div className="flex flex-col md:flex-row items-center mb-4 border rounded-lg shadow-lg border-gray-700 p-2 md:space-x-4">
//                   <label
//                     htmlFor={`mainKey-${mainKeyIndex}`}
//                     className="text-gray-700 font-semibold w-full md:w-20"
//                   >
//                     Main Key
//                   </label>
//                   <input
//                     type="text"
//                     id={`mainKey-${mainKeyIndex}`}
//                     className="form-input rounded p-1 pl-2 w-full md:w-auto mt-2 md:mt-0 focus:ring-1 focus:ring-cyan-800 bg-slate-200 text-black outline-white focus:outline-none"
//                     placeholder="Enter main key name"
//                     required
//                     value={mainKey.name}
//                     onChange={(e) =>
//                       setMainKeys((prevMainKeys) => {
//                         const updatedMainKeys = [...prevMainKeys];
//                         updatedMainKeys[mainKeyIndex].name = e.target.value;
//                         return updatedMainKeys;
//                       })
//                     }
//                   />
//                   <button
//                     type="button"
//                     className="p-3 bg-white border hover:shadow-xl text-red-500 font-bold rounded-full hover:bg-slate-400 hover:text-red-600 flex items-center justify-center mt-2 md:mt-0"
//                     onClick={() => deleteMainKey(mainKeyIndex)}
//                   >
//                     <FaTrashAlt />
//                   </button>
//                 </div>

//                 {mainKey.keyNames.map((keyName, keyIndex) => (
//                   <div
//                     key={keyIndex}
//                     className="flex flex-col md:flex-row items-start md:items-center border p-1 mb-4 border-gray-400 rounded-lg pl-2 space-y-2 md:space-y-0 md:space-x-4"
//                   >
//                     <div className="flex flex-col md:flex-row md:items-center w-full">
//                       <input
//                         type="text"
//                         className="form-input mb-3 sm:mb-0 w-full bg-slate-200 text-black md:w-40 mr-2 rounded p-1 pl-2 focus:outline-none focus:ring-1 focus:ring-cyan-800"
//                         placeholder="Key Name"
//                         required
//                         value={keyName.keyName}
//                         onChange={(e) =>
//                           handleInputChange(
//                             mainKeyIndex,
//                             keyIndex,
//                             "keyName",
//                             e.target.value
//                           )
//                         }
//                       />
//                       <select
//                         className="form-select w-full bg-slate-700 text-white md:w-40 mr-2 rounded p-1 focus:outline-none"
//                         onChange={(e) =>
//                           handleInputChange(
//                             mainKeyIndex,
//                             keyIndex,
//                             "keyType",
//                             e.target.value
//                           )
//                         }
//                         value={keyName.keyType}
//                       >
//                         <option value="string">String</option>
//                         <option value="bool">Boolean</option>
//                         <option value="int">Integer</option>
//                         <option value="double">Double</option>
//                         <option value="enum">Enum</option>
//                       </select>
//                       {keyName.keyType === "enum" && (
//                         <input
//                           type="text"
//                           className="form-input w-full mt-2 md:mt-0 md:w-40 p-1 rounded mr-2"
//                           placeholder="Enum Options (comma separated)"
//                           value={keyName.enumOptions}
//                           onChange={(e) =>
//                             handleInputChange(
//                               mainKeyIndex,
//                               keyIndex,
//                               "enumOptions",
//                               e.target.value
//                             )
//                           }
//                         />
//                       )}
//                       <label
//                         htmlFor={`isFilter-${mainKeyIndex}-${keyIndex}`}
//                         className="inline-flex items-center mr-4 mt-2 md:mt-0"
//                       >
//                         <input
//                           type="checkbox"
//                           id={`isFilter-${mainKeyIndex}-${keyIndex}`}
//                           className="form-checkbox h-5 w-5 text-green-500"
//                           checked={keyName.isFilter}
//                           onChange={(e) =>
//                             handleInputChange(
//                               mainKeyIndex,
//                               keyIndex,
//                               "isFilter",
//                               e.target.checked
//                             )
//                           }
//                         />
//                         <span className="ml-2 text-gray-700 font-semibold">
//                           Is Filter
//                         </span>
//                       </label>
//                       <label
//                         htmlFor={`isMandatory-${mainKeyIndex}-${keyIndex}`}
//                         className="inline-flex items-center mr-4 mt-2 md:mt-0"
//                       >
//                         <input
//                           type="checkbox"
//                           id={`isMandatory-${mainKeyIndex}-${keyIndex}`}
//                           className="form-checkbox h-5 w-5 text-green-500 "
//                           checked={keyName.isMandatory}
//                           onChange={(e) =>
//                             handleInputChange(
//                               mainKeyIndex,
//                               keyIndex,
//                               "isMandatory",
//                               e.target.checked
//                             )
//                           }
//                         />
//                         <span className="ml-2 text-gray-700 font-semibold">
//                           Is Mandatory
//                         </span>
//                       </label>
//                       <label
//                         htmlFor={`isHighlight-${mainKeyIndex}-${keyIndex}`}
//                         className="inline-flex items-center mr-4 mt-2 md:mt-0"
//                       >
//                         <input
//                           type="checkbox"
//                           id={`isHighlight-${mainKeyIndex}-${keyIndex}`}
//                           className="form-checkbox h-5 w-5 text-green-500"
//                           checked={keyName.isHighlight}
//                           onChange={(e) =>
//                             handleInputChange(
//                               mainKeyIndex,
//                               keyIndex,
//                               "isHighlight",
//                               e.target.checked
//                             )
//                           }
//                         />
//                         <span className="ml-2 text-gray-700 font-semibold">
//                           Is Highlight
//                         </span>
//                       </label>
//                       <label
//                         htmlFor={`isVariant-${mainKeyIndex}-${keyIndex}`}
//                         className="inline-flex items-center mt-2 md:mt-0"
//                       >
//                         <input
//                           type="checkbox"
//                           id={`isVariant-${mainKeyIndex}-${keyIndex}`}
//                           className="form-checkbox h-5 w-5 text-green-500"
//                           checked={keyName.isVariant}
//                           onChange={(e) =>
//                             handleInputChange(
//                               mainKeyIndex,
//                               keyIndex,
//                               "isVariant",
//                               e.target.checked
//                             )
//                           }
//                         />
//                         <span className="ml-2 text-gray-700 font-semibold">
//                           Is Variant
//                         </span>
//                       </label>
//                       <button
//                         type="button"
//                         className="p-3 sm:ml-4 ml-0 sm:mb-0 mb-3 bg-white border text-red-500 font-bold rounded-full hover:shadow-xl shadow-lg hover:bg-slate-400 hover:text-red-600 flex items-center justify-center mt-2 md:mt-0"
//                         onClick={() => deleteKeyName(mainKeyIndex, keyIndex)}
//                       >
//                         <FaTrashAlt />
//                       </button>
//                     </div>
//                   </div>
//                 ))}

//                 <div className="flex flex-col md:flex-row">
//                   <button
//                     type="button"
//                     className="p-2 bg-green-700 hover:bg-green-800 text-white font-bold rounded-md px-4 mb-2 md:mb-0 md:mr-2"
//                     onClick={() => addKeyName(mainKeyIndex)}
//                   >
//                     Add Subkey
//                   </button>
//                 </div>
//               </div>
//             ))}
//             <div className="mt-4 flex flex-col md:flex-row items-center  border  border-gray-400 shadow-2xl p-4 rounded-lg">
//               <button
//                 type="button"
//                 className="sm:w-auto  w-full p-2 bg-purple-900 hover:bg-purple-700 text-white font-bold rounded-md px-4 mb-2 md:mb-0 md:mr-2"
//                 onClick={addMainKey}
//               >
//                 Add Main Key
//               </button>

//               <button
//                 type="submit"
//                 className="p-2 sm:w-auto  w-full bg-purple-900 hover:bg-purple-700 text-white font-bold rounded-md px-4 mb-2 md:mb-0 md:mr-2"
//                 onClick={handleSubmit}
//               >
//                 Submit
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </>
//   );
// }

// export default UpdateSpecificationKeys;

