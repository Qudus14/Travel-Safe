import api from "./api";

export const hotelService = {
  async getHotels(){
    const response = await api.get("/api/Hotel");
    return response.data?.data ?? [];
  },
};
