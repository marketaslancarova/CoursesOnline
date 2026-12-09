import CourseCard from './components/CourseCard'
import { courses } from './data/courses'
import './App.css'

function App() {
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
          <CourseCard key={course.id} course={course} />
        ))}
      </section>
    </main>
  )
}

export default App
