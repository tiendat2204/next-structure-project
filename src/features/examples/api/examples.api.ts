import { API_ROUTES } from '@/constants'
import { localApiClient } from '@/lib/api'
import type { Paginated } from '@/types'
import type { CreateExampleInput, Example, ExampleListParams } from '../schemas'

/**
 * Service layer: one function per endpoint, typed in and out, no React.
 * Swap `localApiClient` for `apiClient` when the endpoint lives on your real API.
 */
export const examplesApi = {
  async list (params: ExampleListParams): Promise<Paginated<Example>> {
    const { data } = await localApiClient.get<Paginated<Example>>(API_ROUTES.examples, { params })

    return data
  },
  async create (input: CreateExampleInput): Promise<Example> {
    const { data } = await localApiClient.post<Example>(API_ROUTES.examples, input)

    return data
  }
}
