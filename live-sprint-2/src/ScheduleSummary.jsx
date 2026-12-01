import React from "react";

const ScheduleSummary = ({ selectedCourses, onRemoveCourse }) => {
  console.log(selectedCourses.length);
  // Commented out because it breaks the app

  //   totalCredits = selectedCourses.reduce(
  //     (total, course) => total + course.credits
  //   );

  if (selectedCourses.length === 0) {
    return <p>No courses selected yet.</p>;
  }
  return (
    <div>
      <ul>
        {selectedCourses.map((course) => (
          <li key={course.id}>
            <p>{course.code}</p>
            <p>{course.title}</p>
            <p>{course.credits}</p>
            <button onClick={onRemoveCourse}>Remove</button>
          </li>
        ))}
      </ul>
      <p>Total Credits: {totalCredits}</p>
      {/* Commented out because it breaks the app */}

      {/* <div>
        {totalCredits > 16 && (
          <p>Warning: Credit Overload - Exceeds 16 credits</p>
        )}
      </div> */}
    </div>
  );
};

export default ScheduleSummary;
