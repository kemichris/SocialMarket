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

interface GetCountriesParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
}
export const getCountries = async (params: GetCountriesParams = {}) => {
  const { data } = await api.get("/countries", {
    params,
  });

  return data;
};


interface GetCatalogueParams {
    page?: number;
    limit?: number;
    search?: string;
}

export const getCatalogueManagement = async (
    params: GetCatalogueParams = {}
) => {
    const { data } = await api.get('/pricing/catalogue', { params });
    return data;
};
