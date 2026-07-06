import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

interface register {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: "PASSENGER" | "DRIVER";
}

interface login {
  email: string;
  password: string;
}

export interface profile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: "PASSENGER" | "DRIVER";
  available: boolean;
  rating: number;
}

export type TripStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";

export interface Trip {
  id: number;
  status: TripStatus;
  pickupAddress: string;
  dropoffAddress: string;
  requestedAt: string;
  acceptedAt: string | null;
  completedAt: string | null;
  passenger: profile;
  driver: profile | null;
  passengerRating: number | null;
  ratingComment: string | null;
}



export const userRegister = async (data: register) => {
  const res = await api.post<{ token: string }>("auth/register", data);
  localStorage.setItem("token", res.data.token);
  return res.data.token;
};

export const userLogin = async (data: login) => {
  const res = await api.post<{ token: string }>("auth/login", data);
  localStorage.setItem("token", res.data.token);
  return res.data.token;
};

export const logout = () => {
  localStorage.removeItem("token");
};

export const getProfile = async () => {
  const res = await api.get<profile>("users/me");
  return res.data;
};

export const getDrivers = async () => {
  const res = await api.get<profile[]>("drivers/available");
  return res.data;
};

export const requestTrip = async (data: { pickupAddress: string; dropoffAddress: string }) => {
  const res = await api.post<Trip>("trips", data);
  return res.data;
};

export const getTrips = async () => {
  const res = await api.get<Trip[]>("trips");
  return res.data;
};

export const getPendingTrips = async () => {
  const res = await api.get<Trip[]>("trips/pending");
  return res.data;
};

export const getMyDriverTrips = async () => {
  const res = await api.get<Trip[]>("trips/my");
  return res.data;
};

export const getTripById = async (id: number) => {
  const res = await api.get<Trip>(`trips/${id}`);
  return res.data;
};

export const acceptTrip = async (id: number) => {
  const res = await api.patch<Trip>(`trips/${id}/accept`);
  return res.data;
};

export const completeTrip = async (id: number) => {
  const res = await api.patch<Trip>(`trips/${id}/complete`);
  return res.data;
};

export const rateTrip = async (id: number, data: { rating: number; comment?: string }) => {
  const res = await api.post<Trip>(`trips/${id}/rate`, data);
  return res.data;
};


