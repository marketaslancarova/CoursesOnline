import { useRef, useState } from 'react'
import type { Course } from '../data/courses'

export type ApplicationData = {
  course: Course
  date: string
  email: string
}

type ApplicationFormProps = {
  course: Course
  onSubmit: (data: ApplicationData) => Promise<void>
}

type FormErrors = {
  date?: string
  email?: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function ApplicationForm({ course, onSubmit }: ApplicationFormProps) {
  const [date, setDate] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const dateRef = useRef<HTMLSelectElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSubmitting) return

    const normalizedEmail = email.trim()
    const nextErrors: FormErrors = {}

    if (!date) {
      nextErrors.date = 'Vyberte prosím termín.'
    }

    if (!emailPattern.test(normalizedEmail)) {
      nextErrors.email = 'Zadejte e-mail ve tvaru jmeno@domena.cz.'
    }

    setErrors(nextErrors)

    if (nextErrors.date || nextErrors.email) {
      window.requestAnimationFrame(() => {
        if (nextErrors.date) {
          dateRef.current?.focus()
        } else {
          emailRef.current?.focus()
        }
      })
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit({ course, date, email: normalizedEmail })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="application-form__panel">
      <div className="application-form__intro">
        <p className="course-listing__eyebrow">Vybraný kurz</p>
        <h2 id="application-heading">{course.title}</h2>
        <p>Vyberte si termín a zadejte e-mail pro další krok přihlášky.</p>
      </div>

      <form className="application-form" noValidate onSubmit={handleSubmit}>
        <input type="hidden" name="courseId" value={course.id} />

        <div className="form-field">
          <label htmlFor="course-date">Termín kurzu</label>
          <select
            id="course-date"
            name="courseDate"
            value={date}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? 'course-date-error' : undefined}
            ref={dateRef}
            onChange={(event) => {
              setDate(event.target.value)
              setErrors((current) => ({ ...current, date: undefined }))
            }}
          >
            <option value="">Vyberte termín</option>
            {course.dates.map((date) => (
              <option key={date} value={date}>
                {date}
              </option>
            ))}
          </select>
          {errors.date && (
            <p id="course-date-error" className="form-field__error">
              <span aria-hidden="true">⚠</span> {errors.date}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">Váš e-mail</label>
          <input
            id="contact-email"
            name="contactEmail"
            type="email"
            autoComplete="email"
            value={email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email
                ? 'contact-email-hint contact-email-error'
                : 'contact-email-hint'
            }
            ref={emailRef}
            onChange={(event) => {
              setEmail(event.target.value)
              setErrors((current) => ({ ...current, email: undefined }))
            }}
          />
          <p id="contact-email-hint" className="form-field__hint">
            Na tento e-mail vám pošleme podrobnosti o kurzu.
          </p>
          {errors.email && (
            <p id="contact-email-error" className="form-field__error">
              <span aria-hidden="true">⚠</span> {errors.email}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="application-form__submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Odesílám přihlášku…' : 'Odeslat přihlášku'}
        </button>
      </form>
    </div>
  )
}

export default ApplicationForm
