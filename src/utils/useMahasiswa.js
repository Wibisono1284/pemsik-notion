import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getMahasiswa,
  addMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
} from "../api/mahasiswa";

export function useMahasiswa() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["mahasiswa"],
    queryFn: getMahasiswa,
  });

  const create = useMutation({
    mutationFn: addMahasiswa,
    onSuccess: () => {
      queryClient.invalidateQueries(["mahasiswa"]);
    },
  });

  const update = useMutation({
    mutationFn: updateMahasiswa,
    onSuccess: () => {
      queryClient.invalidateQueries(["mahasiswa"]);
    },
  });

  const remove = useMutation({
    mutationFn: deleteMahasiswa,
    onSuccess: () => {
      queryClient.invalidateQueries(["mahasiswa"]);
    },
  });

  return {
    ...query,
    create,
    update,
    remove,
  };
}
