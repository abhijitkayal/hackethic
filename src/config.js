const localhostBase = "http://localhost:5000";
const productionBase = "https://hackethics-fkc3.onrender.com";

const inferredBase =
  typeof window !== "undefined" && window.location.hostname === "localhost"
    ? localhostBase
    : productionBase;

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || inferredBase;