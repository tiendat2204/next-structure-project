'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { StarIcon } from 'lucide-react'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'
import { useState } from 'react'
import { DataTable } from '@/components/data-table/data-table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DEFAULT_PAGE_SIZE } from '@/constants'
import { useDebouncedValue } from '@/hooks/use-debounced-value'
import { cn } from '@/lib/utils'
import { usePreferencesStore } from '@/stores/preferences.store'
import { useExamples } from '../query/use-examples'
import type { Example } from '../schemas'

function StarButton ({ id }: { id: string }) {
  const starred = usePreferencesStore(state => state.starredIds.includes(id))
  const toggleStarred = usePreferencesStore(state => state.toggleStarred)

  return (
    <Button variant='ghost' size='icon-sm' aria-label='Star' aria-pressed={starred} onClick={() => toggleStarred(id)}>
      <StarIcon className={cn(starred && 'fill-current')} />
    </Button>
  )
}

const columns: ColumnDef<Example>[] = [
  { id: 'star', header: '', cell: ({ row }) => <StarButton id={row.original.id} /> },
  { accessorKey: 'title', header: 'Title' },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <Badge variant={row.original.status === 'done' ? 'default' : 'secondary'}>{row.original.status}</Badge>
  },
  {
    accessorKey: 'createdAt',
    header: 'Created',
    cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString('en-CA')
  }
]

export function ExampleList () {
  // Search and page live in the URL (?q=&page=), so a reload or a shared link keeps them.
  const [{ q, page }, setQuery] = useQueryStates({
    q: parseAsString.withDefault(''),
    page: parseAsInteger.withDefault(1)
  })
  const [search, setSearch] = useState(q)
  const debouncedSearch = useDebouncedValue(search)
  const { data, isLoading, isError, error } = useExamples({ q: debouncedSearch, page, pageSize: DEFAULT_PAGE_SIZE })
  const pageCount = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1

  return (
    <div className='flex flex-col gap-4'>
      <Input
        placeholder='Search examples...'
        value={search}
        onChange={event => {
          setSearch(event.target.value)
          setQuery({ q: event.target.value || null, page: null })
        }}
      />
      {isError
        ? <p className='text-sm text-destructive'>{error.message}</p>
        : <DataTable columns={columns} data={data?.items ?? []} isLoading={isLoading} />}
      <div className='flex items-center justify-end gap-2 text-sm'>
        <span className='text-muted-foreground'>Page {page} of {pageCount}</span>
        <Button variant='outline' size='sm' disabled={page <= 1} onClick={() => setQuery({ page: page - 1 })}>
          Previous
        </Button>
        <Button variant='outline' size='sm' disabled={page >= pageCount} onClick={() => setQuery({ page: page + 1 })}>
          Next
        </Button>
      </div>
    </div>
  )
}
