"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"

import { Section } from "@/components/ui/Section"
import { TextAreaField, TextField } from "@/components/ui/Field"
import { createContact } from "@/lib/api"

const schema = z.object({
  name: z.string().min(1, "Required").max(80),
  email: z.string().email("Enter a valid email"),
  subject: z.string().min(1, "Required").max(120),
  body: z.string().min(1, "Required").max(4000),
})

type FormValues = z.infer<typeof schema>

export function HireMeSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    const result = await createContact(values)
    if (result.ok) {
      toast.success("Message sent — I'll get back to you soon.")
      reset()
    } else {
      toast.error(result.error || "Something went wrong.")
    }
  }

  return (
    <Section id="hire" title="HIRE ME" index="07" tone="dots">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] items-start">
        <div className="max-w-xl">
          <div className="inline-block border-2 border-[var(--ink)] bg-[var(--main)] px-3 py-2 shadow-[4px_4px_0_#111111] mb-5 rotate-[-2deg]">
            <p className="font-mono text-xs font-black tracking-widest text-[#111111]">LET&apos;S BUILD SOMETHING SOLID</p>
          </div>
          <p className="font-sans text-base leading-relaxed max-w-md mb-4">
            Have a backend, product, or platform idea? Send the details and I&apos;ll get back to you.
          </p>
          <p className="font-mono text-xs text-[var(--muted)] tracking-widest">
            / RESPONSE: ASAP
          </p>
        </div>

        <div className="border-brutal bg-[var(--panel)] shadow-brutal-lg">
          <div className="flex items-center gap-2 border-b-2 border-[var(--ink)] px-4 py-3 bg-[var(--bg)]">
            <span className="w-3 h-3 rounded-full bg-[var(--danger)] border border-[var(--ink)]" aria-hidden="true" />
            <span className="w-3 h-3 rounded-full bg-[var(--main)] border border-[var(--ink)]" aria-hidden="true" />
            <span className="w-3 h-3 rounded-full bg-[var(--status-online)] border border-[var(--ink)]" aria-hidden="true" />
            <p className="ml-2 font-mono text-xs font-bold tracking-widest">MESSAGE.exe</p>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 p-5 sm:p-6">
            <TextField
              label="NAME"
              type="text"
              autoComplete="name"
              disabled={isSubmitting}
              error={errors.name?.message}
              aria-invalid={!!errors.name}
              {...register("name")}
            />

            <TextField
              label="EMAIL"
              type="email"
              autoComplete="email"
              disabled={isSubmitting}
              error={errors.email?.message}
              aria-invalid={!!errors.email}
              {...register("email")}
            />

            <TextField
              label="SUBJECT"
              type="text"
              disabled={isSubmitting}
              error={errors.subject?.message}
              aria-invalid={!!errors.subject}
              {...register("subject")}
            />

            <TextAreaField
              label="MESSAGE"
              rows={6}
              disabled={isSubmitting}
              error={errors.body?.message}
              aria-invalid={!!errors.body}
              {...register("body")}
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-brutal btn-brutal-main focus-brutal disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-x-0 disabled:translate-y-0 disabled:shadow-brutal"
            >
              {isSubmitting ? "SENDING…" : "SEND MESSAGE"}
            </button>
          </form>
        </div>
      </div>
    </Section>
  )
}
