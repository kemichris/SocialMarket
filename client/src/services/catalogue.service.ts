import api from "../utils/axios";


interface GetServicesParams {
  page?: number;
  limit?: number;
  search?: string;
  type?: string;
  isActive?: boolean;
}

export const getServices = async (params: GetServicesParams = {}) => {
  const { data } = await api.get("/services", {
    params,
  });

  return data;
};
