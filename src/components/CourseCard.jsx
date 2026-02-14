import { Link } from "react-router-dom";

function CourseCard({ job }) {
  return (
    <div className="course-card">
      <h3>{job.title}</h3>
      <p className="company">{job.company}</p>
      <p>{job.description}</p>

      <Link to={`/job/${job.id}`}>
        <button className="btn primary">View Details</button>
      </Link>
    </div>
  );
}

export default CourseCard;
