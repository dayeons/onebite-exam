import { createTodo } from "@/api/create-todo";
import { QUERY_KEYS } from "@/lib/constants";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateTodoMutation() {
  const QueryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,
    onMutate: () => {},
    onSettled: () => {},
    onSuccess: () => {
      QueryClient.invalidateQueries({
        queryKey: QUERY_KEYS.todo.list,
      }); // 캐시 무효화
    },
    onError: (error) => {
      window.alert(error.message);
    },
  });
}
