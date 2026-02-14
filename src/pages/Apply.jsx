import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addApplication, editApplication } from "../redux/applicationSlice";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import useForm from "../hooks/useForm";

function Apply() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const editingApp = location.state?.application || null;

  const [step, setStep] = useState(1);
  const [skills, setSkills] = useState(editingApp?.skills || [""]);

  const validate = (values) => {
    let errors = {};

    if (!values.name) errors.name = "Name is required";

    if (!values.email) {
      errors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      errors.email = "Invalid email format";
    }

    if (!values.phone) {
      errors.phone = "Phone is required";
    } else if (!/^[0-9]{10}$/.test(values.phone)) {
      errors.phone = "Phone must be 10 digits";
    }

    return errors;
  };

  const { values, errors, handleChange, handleSubmit, setValues } =
    useForm(
      editingApp || {
        name: "",
        email: "",
        phone: "",
        experience: "",
        resume: "",
        coverLetter: "",
        startDate: ""
      },
      validate
    );

  useEffect(() => {
    if (editingApp) {
      setValues(editingApp);
    }
  }, []);

  const addSkillField = () => {
    setSkills([...skills, ""]);
  };

  const handleSkillChange = (index, value) => {
    const updatedSkills = [...skills];
    updatedSkills[index] = value;
    setSkills(updatedSkills);
  };

  const removeSkill = (index) => {
    const updatedSkills = skills.filter((_, i) => i !== index);
    setSkills(updatedSkills);
  };

  const submitForm = () => {
    const applicationData = {
      id: editingApp ? editingApp.id : Date.now(),
      jobId: id,
      applicantName: values.name,
      email: values.email,
      phone: values.phone,
      experience: values.experience,
      skills: skills,
      resume: values.resume || "",
      coverLetter: values.coverLetter,
      startDate: values.startDate
    };

    if (editingApp) {
      dispatch(editApplication(applicationData));
    } else {
      dispatch(addApplication(applicationData));
    }

    navigate("/applications");
  };

  return (
    <div className="container">
      <h2>Application Form</h2>

      {step === 1 && (
        <>
          <input
            name="name"
            placeholder="Full Name"
            value={values.name}
            onChange={handleChange}
          />
          <p className="error">{errors.name}</p>

          <input
            name="email"
            placeholder="Email"
            value={values.email}
            onChange={handleChange}
          />
          <p className="error">{errors.email}</p>

          <input
            name="phone"
            placeholder="Phone Number"
            value={values.phone}
            onChange={handleChange}
          />
          <p className="error">{errors.phone}</p>

          <button
            className="btn primary"
            onClick={() => handleSubmit(() => setStep(2))}
          >
            Next
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <input
            name="experience"
            placeholder="Years of Experience"
            value={values.experience}
            onChange={handleChange}
          />

          <h4>Skills</h4>

          {skills.map((skill, index) => (
            <div key={index} className="skill-row">
              <input
                value={skill}
                onChange={(e) =>
                  handleSkillChange(index, e.target.value)
                }
              />
              <button
                type="button"
                className="btn"
                onClick={() => removeSkill(index)}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="button-row">
            <button
              type="button"
              className="btn"
              onClick={addSkillField}
            >
              Add Skill
            </button>

            <button
              type="button"
              className="btn primary"
              onClick={() => setStep(3)}
            >
              Next
            </button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <label className="resume-label">Upload Resume</label>
          <input
            type="file"
            className="resume-input"
            accept=".pdf,.doc,.docx"
            onChange={(e) =>
              setValues({
                ...values,
                resume: e.target.files[0]?.name
              })
            }
          />

          <textarea
            name="coverLetter"
            placeholder="Cover Letter"
            value={values.coverLetter}
            onChange={handleChange}
          />

          <input
            type="date"
            name="startDate"
            value={values.startDate}
            onChange={handleChange}
          />

          <button
            className="btn primary"
            onClick={() => handleSubmit(submitForm)}
          >
            {editingApp ? "Update" : "Submit"}
          </button>
        </>
      )}
    </div>
  );
}

export default Apply;
