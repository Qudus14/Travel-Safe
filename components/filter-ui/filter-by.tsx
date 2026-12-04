"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Checkbox } from "@/components/ui/checkbox"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form"
import { Switch } from "../ui/switch"
import { useToast } from "@/hooks/use-toast"


const items = [
  {
    id: "recents",
    label: "Recents",
    total: 100,
  },
  {
    id: "home",
    label: "Home",
    total: 100,
  },
  {
    id: "applications",
    label: "Applications",
    total: 100,
  },
  {
    id: "desktop",
    label: "Desktop",
    total: 100,
  },
  {
    id: "downloads",
    label: "Downloads",
    total: 100,
  },
  {
    id: "documents",
    label: "Documents",
    total: 100,
  },
] as const

const FormSchema = z.object({
  items: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one item.",
  }),
})

export function FilterBy() {
  const { toast } = useToast()
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      items: ["recents", "home"],
    },
  })

  function onSubmit(data: z.infer<typeof FormSchema>) {
    toast({
      title: "You submitted the following values:",
      description: (
        <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
          <code className="text-white">{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
                        className="flex flex-row justify-between items-center px-3 space-y-0"
                      ><div className="space-x-3">
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(item.id)}
                            onCheckedChange={(checked) => {
                              return checked
                                ? field.onChange([...field.value, item.id])
                                : field.onChange(
                                    field.value?.filter(
                                      (value) => value !== item.id
                                    )
                                  )
                            }}
                          />
                        </FormControl>
                        <FormLabel className="text-sm text-gray-500 font-semibold">
                          {item.label}
                        </FormLabel>
                        </div>
                        <FormLabel className="text-sm font-semibold text-gray-500 ">
                          {item.total}
                        </FormLabel>
                      </FormItem>
                    )
                  }}
                />
              ))}
              <div className="flex px-3 justify-between items-center">
                        <p className="text-sm font-semibold text-gray-500">Set your own budget</p>
                        <Switch/>
                      </div>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}
