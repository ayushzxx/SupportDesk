
import { apiRequest } from "./api";

export const adminTicketService = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams();

    if (filters.status) params.set("status", filters.status);
    if (filters.priority) params.set("priority", filters.priority);
    if (filters.search) params.set("search", filters.search);

    const query = params.toString();

    return apiRequest(
      `/admin/tickets${query ? `?${query}` : ""}`
    );
  },

  getById: (id) => apiRequest(`/admin/tickets/${id}`),

  updateStatus: (id, status) =>
    apiRequest(`/admin/tickets/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),

  getDashboard: () => apiRequest("/admin/dashboard"),
};
