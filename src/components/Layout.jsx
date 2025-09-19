import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "../navigate/Navigation";
import { FaBars } from "react-icons/fa";

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
      setIsSidebarOpen(window.innerWidth >= 1024);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-slate-800  overflow-hidden">
      {!isLoginPage && (
        <Navigation
          isSidebarOpen={isSidebarOpen}
          closeSidebar={closeSidebar}
          forceOpen={isLargeScreen}
        />
      )}
      <div className="flex flex-1 overflow-hidden">
        {!isLoginPage && (
          <header className="fixed w-full z-40 bg-color1 rounded-sm shadow-md p-3 sm:p-3 md:p-4 lg:p-0 flex items-center">
            <button
              onClick={toggleSidebar}
              className="text-white ml-4 text-2xl lg:hidden "
            >
              <FaBars />
            </button>
          </header>
        )}
        <main className="flex-1 relative overflow-hidden">
          {isLargeScreen && !isLoginPage && (
            <aside
              className={`fixed z-40 bg-white h-full w-60 shadow-md transition-all duration-300 ${
                isSidebarOpen ? "left-0" : "-left-full"
              }`}
            ></aside>
          )}
          <section
            className={`transition-all duration-300 ${
              isLargeScreen ? "ml-60 -mt-10" : ""
            } overflow-hidden`}
          >
            {children}
          </section>
        </main>
      </div>
    </div>
  );
};

export default Layout;
