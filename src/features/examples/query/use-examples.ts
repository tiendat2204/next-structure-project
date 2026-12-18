import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { resourceKeys } from '@/lib/query-keys'
import { examplesApi } from '../api/examples.api'
import type { CreateExampleInput, ExampleListParams } from '../schemas'

export const exampleKeys = resourceKeys('examples')

export function useExamples (params: ExampleListParams) {
  return useQuery({
    queryKey: exampleKeys.list({ ...params }),
    queryFn: () => examplesApi.list(params),
    // Keeps the current page on screen while the next one loads.
    placeholderData: keepPreviousData
  })
}

export function useCreateExample () {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateExampleInput) => examplesApi.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: exampleKeys.lists() })
  })
}
