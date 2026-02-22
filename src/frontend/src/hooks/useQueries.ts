import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useHeading() {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['heading'],
    queryFn: async () => {
      if (!actor) return 'When was my last car ride?';
      return actor.getHeading();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useElapsedTime() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['elapsedTime'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getElapsedTime();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useEditHeading() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newHeading: string) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.editHeading(newHeading);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['heading'] });
    },
  });
}

export function useLogRide() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.log();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['elapsedTime'] });
    },
  });
}
