import api from "./api";

// analytics
export const getPlatformAnalytics = (value = "this_year") =>
  api.get("/admin/analytics/platform", {
    params: { period: value },
  });

// payments
export const getBranchPayments = (value = "this_year") =>
  api.get("/admin/payments", {
    params: { period: value },
  });

// payment details
export const getPaymentDetails = (paymentId) =>
  api.get(`/admin/payments/${paymentId}`);