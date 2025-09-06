import React, { useState } from 'react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: 1,
    specialRequest: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    if (formData.guests < 1) newErrors.guests = 'Guests must be at least 1';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      console.log('Booking submitted:', formData);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        date: '',
        time: '',
        guests: 1,
        specialRequest: ''
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Booking form">
      <label>
        Name:
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={errors.name ? 'true' : 'false'}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </label>

      <label>
        Email:
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={errors.email ? 'true' : 'false'}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </label>

      <label>
        Date:
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          aria-required="true"
        />
        {errors.date && <span className="error">{errors.date}</span>}
      </label>

      <label>
        Time:
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          aria-required="true"
        />
        {errors.time && <span className="error">{errors.time}</span>}
      </label>

      <label>
        Guests:
        <input
          type="number"
          name="guests"
          value={formData.guests}
          min="1"
          onChange={handleChange}
        />
        {errors.guests && <span className="error">{errors.guests}</span>}
      </label>

      <label>
        Special Requests:
        <textarea
          name="specialRequest"
          value={formData.specialRequest}
          onChange={handleChange}
        ></textarea>
      </label>

      <button type="submit">Book Table</button>

      {submitted && <p className="success">Booking submitted successfully!</p>}
    </form>
  );
}
