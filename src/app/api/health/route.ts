/** Liveness for the container healthcheck: answers without rendering a page or calling the API. */
export const dynamic = 'force-static'

export function GET () {
  return Response.json({ status: 'ok' })
}
