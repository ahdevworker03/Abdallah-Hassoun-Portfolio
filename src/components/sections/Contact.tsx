import { useState } from "react"
import { contactDetails } from "../../data/contact"

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT
const FORMSPREE_MISSING = !FORMSPREE_ENDPOINT

interface FormData {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

type FormStatus = "idle" | "loading" | "success" | "error"

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.name.trim()) errors.name = "Name is required"
  if (!data.email.trim()) {
    errors.email = "Email is required"
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email"
  }
  if (!data.message.trim()) {
    errors.message = "Message is required"
  } else if (data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters"
  }
  return errors
}

function Contact() {
  const [form, setForm] = useState<FormData>({ name: "", email: "", message: "" })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>("idle")
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const handleChange =
    (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (status === "success" || status === "error") setStatus("idle")
      const next = { ...form, [field]: e.target.value }
      setForm(next)
      if (touched[field]) {
        setErrors((prev) => ({ ...prev, [field]: validate(next)[field] }))
      }
    }

  const handleBlur = (field: keyof FormData) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validate(form)[field] }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    setTouched({ name: true, email: true, message: true })

    if (Object.keys(validationErrors).length > 0) return

    if (FORMSPREE_MISSING) {
      setStatus("error")
      return
    }

    setStatus("loading")
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: JSON.stringify(form),
        headers: { "Content-Type": "application/json" },
      })
      if (!res.ok) throw new Error("Failed to send")
      setStatus("success")
      setForm({ name: "", email: "", message: "" })
      setTouched({})
    } catch {
      setStatus("error")
    }
  }

  function fieldProps(field: keyof FormData) {
    return {
      id: field,
      name: field,
      required: true,
      value: form[field],
      onChange: handleChange(field),
      onBlur: handleBlur(field),
      disabled: status === "loading",
      "aria-invalid": !!errors[field],
      "aria-describedby": errors[field] ? field + "-error" : undefined,
    }
  }
  function error(field: keyof FormData) {
    return (
      errors[field] && (
        <span id={field + "-error"} className="block font-bold" role="alert">
          {errors[field]}
        </span>
      )
    )
  }
  return (
    <section id="contact" className="inner split">
      <div>
        <h2>Get in touch</h2>
        <p>Have a project in mind or a role to discuss? Tell me what you’re working on.</p>
        <address>
          {contactDetails.map(({ label, url, value }) =>
            url ? (
              <a key={label} href={url}>
                {value}
              </a>
            ) : (
              <span key={label}>{value}</span>
            ),
          )}
        </address>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="fields">
          <label htmlFor="name">
            Name
            <input {...fieldProps("name")} autoComplete="name" />
            {error("name")}
          </label>
          <label htmlFor="email">
            Email
            <input {...fieldProps("email")} type="email" autoComplete="email" />
            {error("email")}
          </label>
        </div>
        <label htmlFor="message">
          Message
          <textarea
            {...fieldProps("message")}
            rows={5}
            placeholder="What would you like to discuss?"
          />
          {error("message")}
        </label>
        <button
          type="submit"
          className="button dark-primary disabled:cursor-not-allowed"
          disabled={status === "loading" || FORMSPREE_MISSING}
        >
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>
        {FORMSPREE_MISSING && (
          <p className="hint" role="alert">
            The contact form is not configured yet. Please email me directly.
          </p>
        )}
        {status === "error" && (
          <p className="hint" role="alert">
            Something went wrong. Please try again or email me directly.
          </p>
        )}
        <p className="hint" role="status">
          {status === "success" ? "Message sent! I'll get back to you soon." : ""}
        </p>
      </form>
    </section>
  )
}
export default Contact
