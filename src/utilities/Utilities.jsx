const BASE_URL = import.meta.env.VITE_BASE_URL;
import axios from "axios";

export const fetchModelData = async (modelId) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/data-for-update-model/${modelId}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching model data:", error);
  }
};

export const fetchCategories = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/categories`);
    return response.data;
  } catch (error) {
    console.error("Error Fetching categories: ", error);
  }
};

export const fetchBrands = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/brands`);
    return response.data;
  } catch (error) {
    console.error("Error Fetching brands: ", error);
  }
};

export const fetchSubscriptionPlans = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/subscription-plans`);
    return response.data;
  } catch (error) {
    console.error("Error Fetching Subscription plans:", error);
  }
};

export const fetchRetailerDetails = async (retailerId) => {
  try {
    const response = await axios.get(`${BASE_URL}/retailer/${retailerId}`);
    return response.data;
  } catch (error) {
    console.error("Error Fetching retailer details ", error);
  }
};

export const fetchRetailerSubscribeDetails = async (retailerId) => {
  try {
    const response = await axios.get(`${BASE_URL}/retailer-subscribe-details/${retailerId}`);    
    return response.data;
  } catch (error) {
    console.error("Error Fetching subscribe details!", error);
  }
};

export const fetchRetailerTransactions = async (retailerId) => {
  try {
    const response = await axios.get(`${BASE_URL}/retailer-transaction/${retailerId}`);
    return response.data;
  } catch (error) {
    console.error("Error Fetching transactions ", error);
  }
};

export const fetchBannersOfRetailers = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/banners-of-retailers`);
    return response.data;
  } catch (error) {
    console.error("Error Fetching Banners ", error);
  }
};

export const fetchShopLogoPendingRequests = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/shoplogo-pending-requests-of-retailers`);
    return response.data;
  } catch (error) {
    console.error("Error Fetching shoplogo pending requests of retailers ", error);
  }
};







