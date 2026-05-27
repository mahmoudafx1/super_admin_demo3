import api from "./api";

export const getServicesByStatus = (status = "PENDING_APPROVAL") =>
  api.get("/admin/services", {
    params: { status }
  });

export const approveService = (id) =>
  api.post(`/admin/services/${id}/approve`, {});

export const rejectService = (id, reason = "No specific reason") =>
  api.post(`/admin/services/${id}/reject`, { reason });