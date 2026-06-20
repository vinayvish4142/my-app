import React, { useState } from 'react';
import '../CSSFiles/Registeration.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Registeration() {
  const baseUrl = 'http://localhost:5219/api/dcandidate'; // Make sure this URL is correct.
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agree: false,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');

  // Handle form field change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is not valid';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.agree) newErrors.agree = 'You must agree to the terms of service';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsLoading(true);
      const requestData = {
        UserName: formData.name, // Match backend model field
        Email: formData.email,
        Password: formData.password,
        RepeatPassword: formData.confirmPassword, // Match backend model field
        Age: 25, // Or whatever default you prefer (Age should be provided)
      };

      console.log('Submitting data: ', requestData);  // Log the data to verify

      axios
        .post(baseUrl + '/RegisterUser', requestData)
        .then((response) => {
          console.log('Registration successful!', response);
          setResponseMessage('Registration successful!');
          setIsLoading(false);
          setFormData({
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            agree: false,
          });
        })
        .catch((error) => {
          console.error('Error during registration:', error.response?.data || error.message);
          setResponseMessage('Error during registration. Please try again.');
          setIsLoading(false);
        });
    } else {
      console.log('Form has errors:', errors);
    }
  };



  return (
    <section className="vh-100 gradient-custom">
      <div className="mask d-flex align-items-center h-100 gradient-custom-3">
        <div className="container h-100" style={{ height: '400px', width: '1200px' }}>
          <div className="row d-flex justify-content-center align-items-center h-100">
            <div className="col-12 col-md-9 col-lg-7 col-xl-6">
              <div className="card" style={{ borderRadius: '15px' }}>
                <div className="card-body p-5">
                  <h2 className="text-center mb-5">Create an account</h2>
                  <form onSubmit={handleSubmit}>
                    {/* Name */}
                    <div className="form-outline">
                      <label className="form-label" htmlFor="form3Example1cg">Your Name</label>
                      <input
                        type="text"
                        id="form3Example1cg"
                        name="name"
                        className="form-control form-control-lg"
                        value={formData.name}
                        onChange={handleChange}
                      />
                      {errors.name && <div className="text-danger">{errors.name}</div>}
                    </div>

                    {/* Email */}
                    <div className="form-outline">
                      <label className="form-label" htmlFor="form3Example3cg">Your Email</label>
                      <input
                        type="email"
                        id="form3Example3cg"
                        name="email"
                        className="form-control form-control-lg"
                        value={formData.email}
                        onChange={handleChange}
                      />
                      {errors.email && <div className="text-danger">{errors.email}</div>}
                    </div>

                    {/* Password */}
                    <div className="form-outline">
                      <label className="form-label" htmlFor="form3Example4cg">Password</label>
                      <input
                        type="password"
                        id="form3Example4cg"
                        name="password"
                        className="form-control form-control-lg"
                        value={formData.password}
                        onChange={handleChange}
                      />
                      {errors.password && <div className="text-danger">{errors.password}</div>}
                    </div>

                    {/* Confirm Password */}
                    <div className="form-outline">
                      <label className="form-label" htmlFor="form3Example4cdg">Repeat your password</label>
                      <input
                        type="password"
                        id="form3Example4cdg"
                        name="confirmPassword"
                        className="form-control form-control-lg"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                      />
                      {errors.confirmPassword && <div className="text-danger">{errors.confirmPassword}</div>}
                    </div>

                    {/* Terms of Service */}
                    <div className="form-check d-flex mt-2">
                      <input
                        className="form-check-input me-2"
                        type="checkbox"
                        value={formData.agree}
                        id="form2Example3cg"
                        name="agree"
                        onChange={handleChange}
                      />
                      <label className="form-check-label" htmlFor="form2Example3g">
                        I agree all statements in <a href="#!" className="text-body"><u>Terms of service</u></a>
                      </label>
                      {errors.agree && <div className="text-danger">{errors.agree}</div>}
                    </div>

                    {/* Submit Button */}
                    <div className="d-flex justify-content-center mt-3">
                      <button type="submit" className="btn btn-primary text-white" disabled={isLoading}>
                        {isLoading ? 'Registering...' : 'Register'}
                      </button>
                    </div>

                    {/* Response Message */}
                    {responseMessage && (
                      <div className={`mt-3 ${responseMessage.includes('success') ? 'text-success' : 'text-danger'}`}>
                        {responseMessage}
                      </div>
                    )}

                    {/* Login Link */}
                    <p className="text-muted mt-3 mb-0">
                      Have already an account? <Link to="/" className="fw-bold">Login here</Link>
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Registeration;
