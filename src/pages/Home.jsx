import jobs from "../data/jobs";
import CourseCard from "../components/CourseCard";

function Home() {
  return (
    <div className="page-container">
      <h2 className="page-title">Available Courses</h2>
      <div className="course-grid">
        {jobs.map(job => (
          <CourseCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}

export default Home;
