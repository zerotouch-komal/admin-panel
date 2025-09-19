import React, { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaChevronDown,
  FaChevronUp,
  FaSignOutAlt,
  FaUser,
  FaBox,
  FaTags,
  FaEnvelope,
  FaHome,
  FaStackExchange,
  FaCommentDollar,
} from "react-icons/fa";
import { AuthContext } from "../auth/AuthContext";

const Navigation = ({ isSidebarOpen, closeSidebar, forceOpen }) => {
  const [openMenu, setOpenMenu] = useState(null);
  const { userRole, logout, userName } = useContext(AuthContext);

  const handleToggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const handleLogout = () => logout();

  return (
    <>
      <div
        onClick={closeSidebar}
        className={`fixed inset-0 z-40 bg-black opacity-50 ${
          isSidebarOpen && !forceOpen ? "block" : "hidden"
        }`}
      ></div>
      <div
        className={`fixed inset-y-0 left-0 z-50 w-60 bg-slate-900  border border-b-0 border-t-0 border-l-0 transform transition-transform duration-500 ease-in-out ${
          isSidebarOpen || forceOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center h-5 px-5 py-6 mt-8  mx-4 rounded-md border ">
          <Link to="/" className="flex items-center">
            <img
              src={"./src/assets/login.png"}
              alt="Logo"
              className="w-12 h-auto rounded-full "
            />
            <span className="ml-2 text-lg font-semibold text-white  ">
              {userName}
            </span>
          </Link>
        </div>
        <nav className="px-4 py-8 h-3/4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-slate-800">
          <ul className="space-y-2">
            {(userRole === 0 || userRole === 1) && (
              <li>
                <div
                  onClick={() => handleToggleMenu("brand")}
                  className="flex items-center justify-between px-4 py-2 text-sm cursor-pointer text-white  hover:bg-slate-100 hover:text-black  rounded-md transition-colors"
                >
                  <span className="flex items-center font-semibold space-x-3">
                    <FaTags className=" text-lg" />
                    <span>Brand</span>
                  </span>
                  {openMenu === "brand" ? (
                    <FaChevronUp size={10} />
                  ) : (
                    <FaChevronDown size={10} />
                  )}
                </div>
                <ul
                  className={`space-y-2 overflow-hidden transition-all duration-500 mt-2 ease-in-out bg-gray-900 rounded ${
                    openMenu === "brand" ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <li>
                    <Link
                      to="/brand"
                      className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                    >
                      Brand
                    </Link>
                  </li>
                </ul>
              </li>
            )}
            {userRole === 0 && (
              <li>
                <div
                  onClick={() => handleToggleMenu("category")}
                  className="flex items-center justify-between px-4 py-2 text-sm cursor-pointer text-white  hover:bg-slate-100 hover:text-black  rounded-md transition-colors"
                >
                  <span className="flex items-center space-x-3 font-semibold ">
                    <FaStackExchange className=" text-lg" />
                    <span>Category</span>
                  </span>
                  {openMenu === "category" ? (
                    <FaChevronUp size={10} />
                  ) : (
                    <FaChevronDown size={10} />
                  )}
                </div>
                <ul
                  className={`overflow-hidden mt-2 bg-gray-900  rounded transition-all duration-500 ease-in-out ${
                    openMenu === "category" ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <li>
                    <Link
                      to="/upload-category"
                      className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                    >
                      Main-Category
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/upload-subcategory"
                      className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                    >
                      Sub-Category
                    </Link>
                  </li>
                </ul>
              </li>
            )}
            {(userRole === 0 || userRole === 1) && (
              <li>
                <div
                  onClick={() => handleToggleMenu("product")}
                  className="flex items-center justify-between px-4 py-2 cursor-pointer text-sm text-white  hover:bg-slate-100 hover:text-black  rounded-md transition-colors"
                >
                  <span className="flex items-center space-x-3 font-semibold">
                    <FaBox className=" text-lg" />
                    <span>Model</span>
                  </span>
                  {openMenu === "product" ? (
                    <FaChevronUp size={10} />
                  ) : (
                    <FaChevronDown size={10} />
                  )}
                </div>
                <ul
                  className={`overflow-hidden mt-2 bg-gray-900  pl-2 rounded transition-all duration-500 ease-in-out ${
                    openMenu === "product" ? "max-h-96" : "max-h-0"
                  }`}
                >
                  {userRole === 0 ? (
                    <>
                      <li>
                        <Link
                          to="/add-model"
                          className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                        >
                          Add Model
                        </Link>
                      </li>

                      <li>
                        <Link
                          to="/add-specification-keys"
                          className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                        >
                          Specification Keys
                        </Link>
                      </li>
                    </>
                  ) : null}
                  <li>
                    <Link
                      to="/navigator"
                      className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                    >
                      Models
                    </Link>
                  </li>
                  {/* <li>
                    <Link
                      to="/models"
                      className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                    >
                      Models
                    </Link>
                  </li> */}
                </ul>
              </li>
            )}

            {(userRole === 0 || userRole === 1) && (
              <li>
                <div
                  onClick={() => handleToggleMenu("enquiry")}
                  className="flex items-center justify-between px-4 py-2 cursor-pointer text-sm text-white  hover:bg-slate-100 hover:text-black  rounded-md transition-colors"
                >
                  <span className="flex font-semibold items-center space-x-3">
                    <FaEnvelope className=" text-lg" />
                    <span>Enquiry</span>
                  </span>
                  {openMenu === "enquiry" ? (
                    <FaChevronUp size={10} />
                  ) : (
                    <FaChevronDown size={10} />
                  )}
                </div>
                <ul
                  className={`overflow-hidden mt-2  bg-gray-900 rounded transition-all duration-500 ease-in-out ${
                    openMenu === "enquiry" ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <li>
                    <Link
                      to="/view-enquiry-history"
                      className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                    >
                      View Enquiries
                    </Link>
                  </li>
                </ul>
              </li>
            )}
            {(userRole === 0 || userRole === 1) && (
              <li>
                <div
                  onClick={() => handleToggleMenu("user")}
                  className="flex items-center justify-between px-4 py-2 cursor-pointer text-sm text-white  hover:bg-slate-100 hover:text-black rounded-md transition-colors"
                >
                  <span className="font-semibold flex items-center space-x-3">
                    <FaUser className="text-lg" />
                    <span>User</span>
                  </span>
                  {openMenu === "user" ? (
                    <FaChevronUp size={12} />
                  ) : (
                    <FaChevronDown size={12} />
                  )}
                </div>
                <ul
                  className={`overflow-hidden mt-2 bg-gray-900  rounded transition-all duration-500 ease-in-out ${
                    openMenu === "user" ? "max-h-96" : "max-h-0"
                  }`}
                >
                  {userRole === 0 && (
                    <>
                      <li>
                        <Link
                          to="/view-all-users"
                          className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                        >
                          Users
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/upload-csv"
                          className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                        >
                          Upload CSV
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/staff"
                          className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                        >
                          Staff
                        </Link>
                      </li>
                    </>
                  )}
                  <li>
                    <Link
                      to="/retailers"
                      className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                    >
                      Retailers
                    </Link>
                  </li>
                </ul>
              </li>
            )}

            {(userRole === 0 ) && (
              <li>
                <div
                  onClick={() => handleToggleMenu("subscription")}
                  className="flex items-center justify-between px-4 py-2 cursor-pointer text-sm text-white  hover:bg-slate-100 hover:text-black  rounded-md transition-colors"
                >
                  <span className="flex font-semibold items-center space-x-3">
                    <FaCommentDollar className=" text-lg" />
                    <span>Subscription</span>
                  </span>
                  {openMenu === "enquiry" ? (
                    <FaChevronUp size={10} />
                  ) : (
                    <FaChevronDown size={10} />
                  )}
                </div>
                <ul
                  className={`overflow-hidden mt-2  bg-gray-900 rounded transition-all duration-500 ease-in-out ${
                    openMenu === "subscription" ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <li>
                    <Link
                      to="/subscription"
                      className="block px-4 hover:font-semibold font-semibold py-2 ml-3 pl-2 text-gray-400 hover:text-gray-200 hover:bg-slate-800 hover:rounded-none text-sm  rounded-md mr-3 transition-colors"
                    >
                      Subscription
                    </Link>
                  </li>
                </ul>
              </li>
            )}
          </ul>
        </nav>
        <div className="absolute bottom-0 w-full px-4  ">
          <button
            onClick={handleLogout}
            className="w-full rounded-lg flex border items-center justify-center px-2 text-gray-400 text-lg font-semibold bg-slate-900 py-2  hover:text-slate-700 mb-4 transition-colors"
          >
            <FaSignOutAlt className="mr-2 text-red-800" /> Logout
          </button>
        </div>
      </div>
    </>
  );
};

export default Navigation;
