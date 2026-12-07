import { apiRequest } from "./api";

export const ticketService = {
  getAll: () => apiRequest("/tickets"),

  getById: (id) => apiRequest(`/tickets/${id}`),

  create: (ticketData) =>
    apiRequest("/tickets", {
      method: "POST",
      body: JSON.stringify(ticketData),
    }),

  update: (id, ticketData) =>
    apiRequest(`/tickets/${id}`, {
      method: "PUT",
      body: JSON.stringify(ticketData),
    }),

  delete: (id) =>
    apiRequest(`/tickets/${id}`, {
      method: "DELETE",
    }),
};