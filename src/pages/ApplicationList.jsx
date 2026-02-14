import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { deleteApplication } from "../redux/applicationSlice";

function ApplicationList() {
  const applications = useSelector(state => state.applications);
  const dispatch = useDispatch();

  return (
    <div className="container">
      <h2>All Applications</h2>

      {applications.map(app => (
        <div key={app.id} className="card">
          <p><strong>Name:</strong> {app.applicantName}</p>
          <p><strong>Experience:</strong> {app.experience}</p>

          <Link
            to={`/applications/${app.id}`}
            state={{ application: app }}
          >
            <button>View Details</button>
          </Link>

          <button onClick={() => dispatch(deleteApplication(app.id))}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ApplicationList;
