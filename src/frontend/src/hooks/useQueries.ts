import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CountdownEvent } from "../backend.d.ts";
import { useActor } from "./useActor";

export function useGetEvents() {
  const { actor, isFetching } = useActor();
  return useQuery<CountdownEvent[]>({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEvents();
    },
    enabled: !!actor && !isFetching,
    staleTime: Number.POSITIVE_INFINITY,
    refetchOnWindowFocus: false,
  });
}

export function useAddEvent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      targetTime,
    }: { name: string; targetTime: bigint }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addEvent(name, targetTime);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export function useDeleteEvent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteEvent(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}
