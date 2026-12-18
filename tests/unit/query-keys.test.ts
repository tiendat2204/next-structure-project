import assert from 'node:assert/strict'
import { test } from 'node:test'
import { resourceKeys } from '../../src/lib/query-keys'

test('list keys ignore param order and empty values', () => {
  const keys = resourceKeys('examples')

  assert.deepEqual(keys.list({ page: 1, q: 'a' }), keys.list({ q: 'a', page: 1, extra: undefined }))
  assert.deepEqual(keys.list({ q: '' }), ['examples', 'list', {}])
})
