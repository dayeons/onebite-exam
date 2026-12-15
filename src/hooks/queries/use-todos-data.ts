import { fetchTodos } from "@/api/fetch-todos";
import { QUERY_KEYS } from "@/lib/constants";
import type { Todo } from "@/types";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export function useTodosData() {
  const queryClient = useQueryClient();

  return useQuery({
    queryFn: async () => {
      const todos = await fetchTodos();

      todos.forEach((todo) =>
        queryClient.setQueryData<Todo>(QUERY_KEYS.todo.detail(todo.id), todo),
      );

      // todo.id 값만을 따로 모아둔 배열이 캐시 데이터
      return todos.map((todo) => todo.id);
    },

    queryKey: QUERY_KEYS.todo.list,
  });
}
