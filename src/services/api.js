import axios from "axios";

const BASE_URL = "https://idebackend-1.onrender.com";

export const getDesigns = () =>
  axios.get(`${BASE_URL}/designs`);

export const getDesignById = (id) =>
  axios.get(`${BASE_URL}/designs/${id}`);

export const addDesign = (design) =>
  axios.post(`${BASE_URL}/designs`, design);

export const updateDesign = (id, design) =>
  axios.put(`${BASE_URL}/designs/${id}`, design);

export const deleteDesign = (id) =>
  axios.delete(`${BASE_URL}/designs/${id}`);

// USER API

export const loginUser = (email, password) =>
  axios.get(
    `${BASE_URL}/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
  );

export const registerUser = (user) =>
  axios.post(`${BASE_URL}/users`, user);

export const checkEmail = (email) =>
  axios.get(
    `${BASE_URL}/users?email=${encodeURIComponent(email)}`
  );