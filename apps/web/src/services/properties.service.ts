import { api } from "@/lib/api";

export interface PropertyFilters {
  search?: string;
  city?: string;
  state?: string;
  country?: string;
  propertyType?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: string;
}

export const propertiesService = {
  async getProperties(filters?: PropertyFilters) {
    const { data } = await api.get("/properties", { params: filters });
    return data;
  },

  async getPropertyById(id: string) {
    const { data } = await api.get(`/properties/${id}`);
    return data;
  },

  async createProperty(payload: Record<string, unknown>) {
    const { data } = await api.post("/properties", payload);
    return data;
  },

  async updateProperty(id: string, payload: Record<string, unknown>) {
    const { data } = await api.patch(`/properties/${id}`, payload);
    return data;
  },

  async deleteProperty(id: string) {
    const { data } = await api.delete(`/properties/${id}`);
    return data;
  },
};
