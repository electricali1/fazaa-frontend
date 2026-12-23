import { useState } from "react";
import { useNavigate } from "react-router";
import { signUp } from "../services/authService";
import "./AuthForm.css";

function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    passwordConf: "",
    whatsappNumber: "",
  });
  const [ submitting, setSubmitting ] = useState(false)

  const { username, email, password, passwordConf, whatsappNumber } = formData;

  function handleChange(event){
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });

  }


  async function handleSubmit(event){
    event.preventDefault();
    try {
      setSubmitting(true)
      const userData = { username, email, password };
      if (whatsappNumber.trim()) {
        userData.whatsappNumber = whatsappNumber.trim();
      }
      await signUp(userData);
      navigate('/sign-in')
    } catch (err) {
      setError(err.response?.data?.err || "Something went wrong, try again");
      setSubmitting(false)
    }
  }

  function isFormInvalid(){
    return !(username && email && password && password === passwordConf);
  };

  return (
    <main className="container">
      <h1>Sign Up</h1>
      {error && <p className="error">{error}</p>}
      <form className="auth-form" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            value={username}
            name="username"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            name="email"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            name="password"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="confirm">Confirm Password:</label>
          <input
            type="password"
            id="confirm"
            value={passwordConf}
            name="passwordConf"
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="whatsappNumber">WhatsApp number (optional):</label>
          <input
            type="tel"
            id="whatsappNumber"
            value={whatsappNumber}
            name="whatsappNumber"
            placeholder="3XXXXXXX"
            pattern="(\+973)?[0-9]{8}"
            title="8 digits, you can start with +973"
            onChange={handleChange}
          />
          <small className="muted">So people can contact you after a task is accepted.</small>
        </div>
        <div>
          <button disabled={isFormInvalid() || submitting}>{submitting ? 'Signing up...' : 'Sign Up'}</button>
          <button type="button" onClick={() => navigate("/")}>Cancel</button>
        </div>
      </form>
    </main>
  );
}
export default Signup;
