/**
 * COMPONENT: App.jsx (Main Parent Component)
 * ------------------------------------------
 * This is the main component of the app.
 * It stores the `selectedCourses` state (the courses the user has added).
 * It passes data and functions down to child components.
 */
import { useState } from "react";
import { COURSES } from "./courses";
import CourseList from "./CourseList";
import ScheduleSummary from "./ScheduleSummary";

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);

  // Adds a course to selectedCourses if it is not already in the list
  function handleAddCourse(course) {
    // .some() checks if at least one course in selectedCourses already has the same id (returns true or false)
    const alreadyAdded = selectedCourses.some((item) => item.id === course.id);
    console.log(alreadyAdded);
    if (alreadyAdded) return;

    selectedCourses.push(course);

    // I don't know what specific code to write to fix the add error, but it's clear that
    // this function is not updating the selectedCourses state properly.
    // I believe the solution has to do with using a .map() function and using the 3 dots (...)
    // to append the previous entries of the array.
    setSelectedCourses(selectedCourses);
  }

  function handleRemoveCourse(courseId) {
    setSelectedCourses((courses) =>
      courses.filter((course) => {
        course.id !== courseId;
      })
    );
  }

  return (
    <main>
      <h1>OU CSE Semester Course Planner</h1>
      <p>Selected Courses: {selectedCourses.length}</p>

      <CourseList courses={COURSES} onAddCourse={handleAddCourse} />

      <hr />
      {/* TICKET 2: Render your ScheduleSummary component below this line */}
      <ScheduleSummary
        selectedCourses={selectedCourses}
        onRemoveCourse={handleRemoveCourse}
      />
    </main>
  );
}

export default App;
