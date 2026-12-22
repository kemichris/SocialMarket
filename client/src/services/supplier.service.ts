import api from "../utils/axios";

export const getSuppliers = async () => {
  const { data } = await  api.get("/suppliers");
  return data;
};
