import React from "react";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Layout from "./components/Layout";
import Login from "./auth/Login";
import EnquiryHistory from "./components/view/ViewEnquiryHistory";
import AdminDashboard from "./components/AdminDashboard";
import AddSubCat from "./components/category/SubCategory";
import Category from "./components/category/MainCategory";
import Users from "./components/view/ViewUsers";
import AddVariant from "./components/variant/AddVariant";
import UpdateModel from "./components/model/UpdateModel";
import UpdateVideoLinkAndThumbnail from "./components/model/UpdateVideoLinkAndThumbnail";
import AddModel from "./components/model/AddModel";
import ViewModels from "./components/model/Models";
import ModelSpecification from "./components/model/ModelDetails";
import Brand from "./components/brand/Brand";

import ViewRetailerProducts from "./components/view/ViewRetailerProducts";
import OfferForCustomers from "./components/offer/OfferForCustomers";
import OfferForRetailers from "./components/offer/OfferForRetailers";
import Retailers from "./components/user/Retailers";
import UploadCSV from "./components/user/UploadCSV";
import AddStaff from "./components/user/Staff";
import ProtectedRoute from "./auth/ProtectedRoute";
import ModelDetails from "./components/model/ModelDetails";

import AddSpecificationKeys from "./components/specification/AddSpecificationKeys";
import SpecificationKeysList from "./components/specification/SpecificationKeysList";
import UpdateSpecificationKeys from "./components/specification/UpdateSpecificationKeys";
import EnquiryDetails from "./components/view/EnquiryDetails";
import Subscription from "./components/subscription/Subcription";
import Navigator from "./components/model/Navigator";
import SubscriptionDetails from "./components/subscription/SubscriptionDetails";
import PendingRetailersData from "./components/offer/PendingRetailersData";
import RetailerBannerDetails from "./components/offer/RetailerBannerDetails";
import { Filter } from "./components/variant/Filter";

const App = () => {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="*"
          element={
            <Layout>
              <Routes>
                <Route
                  path="/"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/brand"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <Brand />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/upload-category"
                  element={
                    <ProtectedRoute allowedRoles={[0]}>
                      <Category />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/upload-subcategory"
                  element={
                    <ProtectedRoute allowedRoles={[0]}>
                      <AddSubCat />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/view-all-users"
                  element={
                    <ProtectedRoute allowedRoles={[0]}>
                      <Users />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/upload-csv"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <UploadCSV />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/staff"
                  element={
                    <ProtectedRoute allowedRoles={[0]}>
                      <AddStaff />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/retailers"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <Retailers />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/view-retailer-products/:userId"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <ViewRetailerProducts />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/subscription"
                  element={
                    <ProtectedRoute allowedRoles={[0]}>
                      <Subscription />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/offer/:retailerId"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <OfferForCustomers />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/retailer-subscription-details/:retailerId"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <SubscriptionDetails />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/offer-for-retailers"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <OfferForRetailers />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/pending-retailers-data"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <PendingRetailersData />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/retailer-banner-details/:offerId"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <RetailerBannerDetails />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/brands"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <Brand />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/add-model"
                  element={
                    <ProtectedRoute allowedRoles={[0]}>
                      <AddModel />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/add-specification-keys"
                  element={
                    <ProtectedRoute allowedRoles={[0]}>
                      <AddSpecificationKeys />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/specification-keys-list"
                  element={
                    <ProtectedRoute allowedRoles={[0]}>
                      <SpecificationKeysList />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/update-specification-keys/:Id"
                  element={
                    <ProtectedRoute allowedRoles={[0]}>
                      <UpdateSpecificationKeys />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/add-variant/:variantId"
                  element={
                    <ProtectedRoute allowedRoles={[0]}>
                      <AddVariant />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/update-model/:ModelId"
                  element={
                    <ProtectedRoute allowedRoles={[0]}>
                      <UpdateModel />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/view-enquiry-history/:userId?"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <EnquiryHistory />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/enquiry-details"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <EnquiryDetails />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/navigator"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <Navigator />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/models"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <ViewModels />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/model/:variantId"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <ModelDetails />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/model-detail/:id"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <ModelSpecification />
                    </ProtectedRoute>
                  }
                />
                 <Route
                  path="/filter/:type"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                     <Filter/>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/update-video-link-thumbnail/:variantId"
                  element={
                    <ProtectedRoute allowedRoles={[0, 1]}>
                      <UpdateVideoLinkAndThumbnail />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </Layout>
          }
        />
      </Routes>
    </>
  );
};

export default App;
