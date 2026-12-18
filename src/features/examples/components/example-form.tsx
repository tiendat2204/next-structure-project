'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toApiError } from '@/lib/api'
import { useCreateExample } from '../query/use-examples'
import { type CreateExampleInput, createExampleSchema, exampleStatuses } from '../schemas'

export function ExampleForm () {
  const createExample = useCreateExample()
  const form = useForm<CreateExampleInput>({
    resolver: zodResolver(createExampleSchema),
    defaultValues: { title: '', status: 'todo' }
  })

  const onSubmit = form.handleSubmit(async values => {
    try {
      await createExample.mutateAsync(values)
      toast.success('Example created')
      form.reset()
    } catch (error) {
      const apiError = toApiError(error)

      // Map server-side field errors back onto the form.
      for (const [field, messages] of Object.entries(apiError.fieldErrors)) {
        form.setError(field as keyof CreateExampleInput, { message: messages[0] })
      }

      toast.error(apiError.message)
    }
  })

  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldGroup>
        <Controller
          control={form.control}
          name='title'
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor='example-title'>Title</FieldLabel>
              <Input id='example-title' aria-invalid={fieldState.invalid} placeholder='Write docs' {...field} />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name='status'
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor='example-status'>Status</FieldLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id='example-status' aria-invalid={fieldState.invalid}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {exampleStatuses.map(status => <SelectItem key={status} value={status}>{status}</SelectItem>)}
                </SelectContent>
              </Select>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Button type='submit' disabled={createExample.isPending}>
          {createExample.isPending ? 'Saving...' : 'Add example'}
        </Button>
      </FieldGroup>
    </form>
  )
}
