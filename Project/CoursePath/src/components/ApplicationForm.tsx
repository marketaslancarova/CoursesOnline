import type { Course } from '../data/courses'

type ApplicationFormProps = {
  course: Course
}

function ApplicationForm({ course }: ApplicationFormProps) {
  return (
    <div className="application-form__panel">
      <div className="application-form__intro">
        <p className="course-listing__eyebrow">Vybraný kurz</p>
        <h2 id="application-heading">{course.title}</h2>
        <p>Vyberte si termín a zadejte e-mail pro další krok přihlášky.</p>
      </div>

      <form className="application-form" onSubmit={(event) => event.preventDefault()}>
        <input type="hidden" name="courseId" value={course.id} />

        <div className="form-field">
          <label htmlFor="course-date">Termín kurzu</label>
          <select id="course-date" name="courseDate" defaultValue="">
            <option value="">Vyberte termín</option>
            {course.dates.map((date) => (
              <option key={date} value={date}>
                {date}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">Váš e-mail</label>
          <input
            id="contact-email"
            name="contactEmail"
            type="email"
            autoComplete="email"
          />
          <p className="form-field__hint">
            Na tento e-mail vám pošleme podrobnosti o kurzu.
          </p>
        </div>

        <button type="submit" className="application-form__submit">
          Odeslat přihlášku
        </button>
      </form>
    </div>
  )
}

export default ApplicationForm
