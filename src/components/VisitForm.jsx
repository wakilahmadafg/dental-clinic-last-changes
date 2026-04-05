import './VisitForm.css';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
// const navigate = useNavigate();


const API = process.env.REACT_APP_API_URL;
export default function ReserveForm() {
   const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    doctor_id: '',
    date: '',
    time_slot: '',
    problem: ''
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
  axios.get(`${API}/api/doctors`)
      .then(res => setDoctors(res.data))
      .catch(() => setError('Error! While loading the doctors.'));
  }, []);

  const generateTimeSlots = () => {
    const slots = [];
    let hour = 10;
    while (hour < 19) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
      slots.push(`${hour.toString().padStart(2, '0')}:30`);
      hour++;
    }
    return slots;
  };

  useEffect(() => {
    const fetchBookedTimes = async () => {
      if (form.doctor_id && form.date) {
        try {
          const res = await axios.get(`${API}/api/booked-times?doctor_id=${form.doctor_id}&date=${form.date}`);
          const allSlots = generateTimeSlots();
          const filtered = allSlots.filter(slot => !res.data.includes(slot));
          setAvailableSlots(filtered);
          setForm(prev => ({ ...prev, time_slot: '' }));
        } catch {
          setAvailableSlots(generateTimeSlots());
          setForm(prev => ({ ...prev, time_slot: '' }));
        }
      } else {
        setAvailableSlots([]);
        setForm(prev => ({ ...prev, time_slot: '' }));
      }
    };

    fetchBookedTimes();
  }, [form.doctor_id, form.date]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!form.date || !form.time_slot) {
      setError('Please select the date and the time!');
      return;
    }

axios.post(`${API}/api/reserve`, {
      name: form.name,
      phone: form.phone,
      doctor_id: form.doctor_id,
      date: form.date,
      time_slot: form.time_slot,
      problem: form.problem
    })
      .then(() => {
        setSuccess(true);
        setForm({ name: '', phone: '', doctor_id: '', date: '', time_slot: '', problem: '' });
        setAvailableSlots([]);
        setTimeout(() => {
         navigate('/');
        }, 1000);
      })
      .catch(err => {
        if (err.response && err.response.data.error) {
          setError(err.response.data.error);
        } else {
          setError('Error, while Booking the time!');
        }
      });
  };

  return (
    <div className="form-wrapper">
      <div className="reserve-form">
        <h2>Book Your Appointment</h2>

        {success && <p style={{ color: 'green' }}>✅You successfully booked your appointment!</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            type="number"
            placeholder="Phone"
            value={form.phone}
            onChange={e => setForm({ ...form, phone: e.target.value })}
            required
          />

          <select
            value={form.problem}
            onChange={e => setForm({ ...form, problem: e.target.value })}
            required
          >
            <option value="">-- Select Service --</option>
            <option value="Orthodontic">Orthodontic</option>
            <option value="Teeth Whitening"> Teeth Whitening</option>
            <option value="Dental Implant">  Dental Implant</option>
            <option value=" Tooth Extraction"> Tooth Extraction</option>
            <option value="Kids Dentistry">Kids Dentistry</option>
            <option value="Other ">Other</option>
          </select>

          <select
            value={form.doctor_id}
            onChange={e => setForm({ ...form, doctor_id: e.target.value })}
            required
          >
            <option value="">--Select Doctor--</option>
            {doctors.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>

          <input
            type="date"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
            required
          />

          <select
            value={form.time_slot}
            onChange={e => setForm({ ...form, time_slot: e.target.value })}
            required
          >
            <option value="">--  Select hours --</option>
            {availableSlots.map((slot, i) => (
              <option key={i} value={slot}>{slot}</option>
            ))}
          </select>

          <button type="submit">Book</button>
        </form>
      </div>
    </div>
  );
}
