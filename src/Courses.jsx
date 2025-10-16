import React from "react";

const courses = [
  { id: 1, title: "Web Development", description: "Learn HTML, CSS, JS and React." },
  { id: 2, title: "Data Science", description: "Learn Python, Pandas, and ML." },
  { id: 3, title: "UI/UX Design", description: "Design beautiful interfaces." },
];

function Courses() {
  return (
    <section>
      <h2>Our Courses</h2>
      <div className="course-grid">
        {courses.map(course => (
          <div key={course.id} className="course-card">
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <button>Enroll Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;