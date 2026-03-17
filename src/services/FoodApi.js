import api from "./api";

export const fetchFood = async () => {
  const res = await api.get("/store"); 
  return { store: res.data }; // Bọc lại để khớp với state.store trong Context
};