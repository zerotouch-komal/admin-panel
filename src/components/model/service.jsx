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
        return response.data
    } catch (error) {
        console.error("Error Fetching categories: ", error);
    }
};

export const fetchBrands = async () => {
    try {
        const response = await axios.get(`${BASE_URL}/brands`);
        return response.data
    } catch (error) {
        console.error("Error Fetching categories: ", error);
    }
};


export const fetchSpecifications = async (selectedSpec) => {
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
      return (initializedSpecs);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };