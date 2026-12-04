"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form"
import { useEffect } from "react"

interface FilterItem {
  id: string
  label: string
  total: number
}

interface PopularFilterProps {
  items: FilterItem[]
  selectedItems: string[]
  onSelectionChange: (selectedItems: string[]) => void
}

const FormSchema = z.object({
  items: z.array(z.string()),
})

export function AttractionPopular({ items, selectedItems, onSelectionChange }: PopularFilterProps) {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      items: selectedItems,
    },
  })

  // Update form when selectedItems prop changes
  useEffect(() => {
    form.setValue("items", selectedItems)
  }, [selectedItems, form])

  // Watch for changes and notify parent
  useEffect(() => {
    const subscription = form.watch((value) => {
      const selectedItems = value.items
      if (selectedItems?.every((item): item is string => typeof item === "string")) {
        onSelectionChange(selectedItems)
      }
    })
    return () => subscription.unsubscribe()
  }, [form, onSelectionChange])

  return (
    <Form {...form}>
      <form className="space-y-2">
        <FormField
          control={form.control}
          name="items"
          render={() => (
            <FormItem>
              {items.map((item) => (
                <FormField
                  key={item.id}
                  control={form.control}
                  name="items"
                  render={({ field }) => {
                    return (
                      <FormItem
                        key={item.id}
                        className="flex flex-row justify-between items-center px-1 py-1 space-y-0 hover:bg-gray-50 rounded"
                      >
                        <div className="flex items-center space-x-3">
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(item.id)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, item.id])
                                  : field.onChange(field.value?.filter((value) => value !== item.id))
                              }}
                            />
                          </FormControl>
                          <FormLabel className="text-sm text-gray-600 font-medium cursor-pointer">
                            {item.label}
                          </FormLabel>
                        </div>
                        <FormLabel className="text-sm font-semibold text-gray-500 cursor-pointer">
                          ({item.total})
                        </FormLabel>
                      </FormItem>
                    )
                  }}
                />
              ))}
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
