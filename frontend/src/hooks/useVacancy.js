"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createVacancy,
  getChoices,
  getVacancies,
  getVacancy,
  updateVacancy,
  deleteVacancy,
} from "@/services/vacancy.service";

export const useChoices = () => {
  return useQuery({
    queryKey: ["choices"],
    queryFn: getChoices,
  })
};

export const useVacancies = () => {
  return useQuery({
    queryKey: ["vacancies"],
    queryFn: getVacancies,
  })
};

export const useVacancy = (id) => {
  return useQuery({
    queryKey: ["vacancy", id],
    queryFn: () => getVacancy(id),
    enabled: !!id,
  })
};

export const useCreateVacancy = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVacancy,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vacancies"],
      });
    },
  })
};

export const useUpdateVacancy = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateVacancy,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vacancies"],
      });
    },
  })
};

export const useDeleteVacancy = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVacancy,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["vacancies"],
      });
    },
  })
}