import type { Course } from '../data/courses'

type CourseCardProps = {
  course: Course
  onSelect: (courseId: string) => void
}

const priceFormatter = new Intl.NumberFormat('cs-CZ', {
  style: 'currency',
  currency: 'CZK',
  maximumFractionDigits: 0,
})

function formatTermCount(count: number) {
  if (count === 1) return '1 termín'
  if (count >= 2 && count <= 4) return `${count} termíny`
  return `${count} termínů`
}

function CourseCard({ course, onSelect }: CourseCardProps) {
  const headingId = `course-${course.id}`

  return (
    <article className="course-card" aria-labelledby={headingId}>
      <div className="course-card__content">
        <h2 id={headingId}>{course.title}</h2>
        <p>{course.description}</p>
      </div>

      <dl className="course-card__details">
        <div>
          <dt>Cena</dt>
          <dd>{priceFormatter.format(course.price)}</dd>
        </div>
        <div>
          <dt>Termíny</dt>
          <dd>{formatTermCount(course.dates.length)}</dd>
        </div>
      </dl>

      <button
        type="button"
        className="course-card__button"
        aria-controls="application-form"
        onClick={() => onSelect(course.id)}
      >
        Objednat kurz
      </button>
    </article>
  )
}

export default CourseCard
