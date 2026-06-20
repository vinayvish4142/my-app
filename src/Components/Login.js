import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // Correct import of useNavigate
import axios from 'axios';
import '../CSSFiles/Login.css';

function Login() {
  const baseUrl = 'http://localhost:5219/api/dcandidate';

  const navigate = useNavigate();  // Correctly initialize the useNavigate hook

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is not valid';
    if (!formData.password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      const requestData = {
        email: formData.email,
        password: formData.password,
      };

      console.log('Request Data:', requestData);  // Log the data being sent

      axios
        .post(baseUrl + '/Login', requestData, {
          headers: {
            'Content-Type': 'application/json',  // Ensure correct header is set
          },
        })
        .then((response) => {
          console.log('Login successful!', response);
          setResponseMessage('Login successful!');
          setIsLoading(false);
          setFormData({ email: '', password: '' });
          const MemDetails = response.data.user.userName;
          navigate('/adminDashboard', { state: { userName: MemDetails } });  // Correct usage of navigate
        })
        .catch((error) => {
          console.error('Error during login:', error);
          if (error.response && error.response.data) {
            setResponseMessage(error.response.data.message || 'Error during login. Please try again.');
          } else {
            setResponseMessage('Error during login. Please try again.');
          }
          setIsLoading(false);
        });
    }
  };

  return (
    <section className="vh-100 gradient-custom">
      <div className="container py-5 h-100" style={{ height: '400px', width: '1200px' }}>
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col-12 col-md-8 col-lg-6 col-xl-5">
            <div className="card">
              <div className="card-body">
                <h2 className="text-center mb-5">Login</h2>

                <form onSubmit={handleSubmit}>
                  <div className="form-outline form-white">
                    <label className="form-label" htmlFor="typeEmailX">Email</label>
                    <input
                      type="email"
                      id="typeEmailX"
                      name="email"
                      className="form-control form-control-lg"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && <div className="text-danger">{errors.email}</div>}
                  </div>

                  <div className="form-outline form-white">
                    <label className="form-label" htmlFor="typePasswordX">Password</label>
                    <input
                      type="password"
                      id="typePasswordX"
                      name="password"
                      className="form-control form-control-lg"
                      value={formData.password}
                      onChange={handleChange}
                    />
                    {errors.password && <div className="text-danger">{errors.password}</div>}
                  </div>

                  <p className="small pb-lg-2"><a href="#!">Forgot password?</a></p>

                  <div className="d-flex justify-content-center">
                    <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={isLoading}>
                      {isLoading ? 'Loading...' : 'Login'}
                    </button>
                  </div>
                </form>

                <div className="mt-3">
                  <p className="mb-0">Don't have an account? <Link to="/registration" className="fw-bold">Sign Up</Link></p>
                </div>

                {responseMessage && <div className="mt-3 text-center">{responseMessage}</div>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;
