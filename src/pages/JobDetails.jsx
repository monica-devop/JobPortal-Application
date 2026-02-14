import { useParams, useNavigate } from "react-router-dom";
import jobs from "../data/jobs";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const job = jobs.find(j => j.id === Number(id));

  if (!job) return <p>Course Not Found</p>;

  return (
    <div className="container">
      <h2>{job.title}</h2>
      <p><strong>Institute:</strong> {job.company}</p>
      <p>{job.description}</p>
      <p><strong>Requirements:</strong> {job.requirements}</p>
      <p><strong>Benefit:</strong> {job.salary}</p>

      <button onClick={() => navigate(`/apply/${job.id}`)}>
        Apply Now
      </button>
    </div>
  );
}

export default JobDetails;
