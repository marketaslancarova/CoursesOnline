import { useRef, useState } from 'react'
import ApplicationForm, {
  type ApplicationData,
} from './components/ApplicationForm'
import CourseCard from './components/CourseCard'
import { courses } from './data/courses'
import { createApplication } from './lib/applications'
import './App.css'

function App() {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null)
  const applicationSectionRef = useRef<HTMLElement>(null)
  const selectedCourse = courses.find((course) => course.id === selectedCourseId)

  function handleCourseSelect(courseId: string) {
    setSelectedCourseId(courseId)
    window.requestAnimationFrame(() => {
      applicationSectionRef.current?.focus()
      applicationSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
  }

  async function handleApplicationSubmit(data: ApplicationData) {
    await createApplication({
      courseTitle: data.course.title,
      date: data.date,
      email: data.email,
    })
  }

  return (
    <main className="course-listing">
      <header className="course-listing__header">
        <p className="course-listing__eyebrow">Rekvalifikační kurzy</p>
        <h1>Vyberte si kurz pro další profesní krok</h1>
        <p>
          Praktické online kurzy, které zvládnete bez předchozích zkušeností.
        </p>
      </header>

      <section className="course-grid" aria-labelledby="courses-heading">
        <h2 id="courses-heading" className="visually-hidden">
          Nabídka kurzů
        </h2>
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onSelect={handleCourseSelect}
          />
        ))}
      </section>

      {selectedCourse && (
        <section
          id="application-form"
          className="application-section"
          aria-labelledby="application-heading"
          ref={applicationSectionRef}
          tabIndex={-1}
        >
          <ApplicationForm
            key={selectedCourse.id}
            course={selectedCourse}
            onSubmit={handleApplicationSubmit}
          />
        </section>
      )}
    </main>
  )
}

export default App
