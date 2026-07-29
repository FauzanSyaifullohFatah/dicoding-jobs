import api from "@/lib/axios";

export const getVacancies = async () => {
  const response = await api.get("/vacancies/");
  return response.data;
}

export const getVacancy = async (id) => {
  const response = await api.get(`/vacancies/${id}/`);
  return response.data;
}

export const getChoices = async () => {
  const response = await api.get("/vacancies/choices/");
  return response.data;
}

export const createVacancy = async (payload) => {
  const response = await api.post("/vacancies/", payload);
  return response.data
}

export const updateVacancy = async ({ id, data }) => {
  const response = await api.put(`/vacancies/${id}/`, data);
  return response.data;
}

export const deleteVacancy = async (id) => {
  const response = await api.delete(`/vacancies/${id}/`);
  return response.data;
}