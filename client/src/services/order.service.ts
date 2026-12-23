
import api from "../utils/axios";

export interface NumberOrder {
  id: string;
  reference: string;
  service: string | null;
  phoneNumber: string | null;
  activationCode: string | null;
  amount: string;
  status: string;
  date: string;
  completedAt: string | null;
}

export const getNumberOrders = async (page = 1, limit = 10) => {
  const response = await api.get('/orders/numbers', {
    params: { page, limit },
  });

  return response.data;
};