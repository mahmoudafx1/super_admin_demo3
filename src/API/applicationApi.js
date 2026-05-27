import api from "./api";


export const getApplicationById = (id) =>
   api.get(`/admin/branches/${id}`);

export const approveApplication = (id) =>
   api.post(`/admin/branches/${id}/approve`, {});

// في ملف API/applicationApi.js
export const rejectApplication = (id, reason) =>
   api.post(`/admin/branches/${id}/reject`, { rejection_reason: reason });

export const getApplications = (status) =>
   api.get("/admin/branches", {
      params: {
         status: status,
      },
   });

export const getApprovedApplications = (category) =>
   api.get("/admin/branches", {
      params: {
         status: "APPROVED",
         category,
      },
   });