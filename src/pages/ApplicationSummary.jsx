import { useLocation, useNavigate } from "react-router-dom";

function ApplicationSummary() {
  const location = useLocation();
  const navigate = useNavigate();
  const app = location.state?.application;

  if (!app) return <p>No Data Found</p>;

  return (
    <div className="container">
      <h2>Application Summary</h2>

      <p>Name: {app.applicantName}</p>
      <p>Email: {app.email}</p>
      <p>Phone: {app.phone}</p>
      <p>Experience: {app.experience}</p>
      <p>Skills: {app.skills?.join(", ")}</p>
      <p>Start Date: {app.startDate}</p>

      <button
        onClick={() =>
          navigate(`/apply/${app.jobId}`, {
            state: { application: app }
          })
        }
      >
        Edit Application
      </button>
    </div>
  );
}

export default ApplicationSummary;
