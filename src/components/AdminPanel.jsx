import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminPanel.css';
import { useNavigate } from 'react-router-dom'; //

export default function AdminPanel() {
  const [reservations, setReservations] = useState([]);
  const [services, setServices] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    loadReservations();
    loadServices();
  }, []);


  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:3006/api/logout');
      navigate('/'); // 👈 رفتن به صفحه لاگین
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };
  const loadReservations = () => {
    axios.get('http://localhost:3006/api/reservations')
      .then(res => setReservations(res.data));
  };

  const loadServices = () => {
    axios.get('http://localhost:3006/api/services')
      .then(res => setServices(res.data));
  };

  const updateStatus = (id, newStatus) => {
    axios.put(`http://localhost:3006/api/reservations/${id}/status`, { status: newStatus })
      .then(() => loadReservations());
  };

  const deleteService = (id) => {
    axios.delete(`http://localhost:3006/api/services/${id}`)
      .then(() => loadServices());
  };

  const handleImageChange = (e, id) => {
    const formData = new FormData();
    formData.append('image', e.target.files[0]);
    axios.put(`http://localhost:3006/api/services/${id}/image`, formData)
      .then(() => loadServices());
  };
  const updateTitle = (id, newTitle) => {
    axios.put(`http://localhost:3006/api/services/${id}`, { title: newTitle })
      .then(() => loadServices())
      .catch(err => console.error("Error While Saving The Title:", err));
  };
  const deleteReservation = (id) => {
    if (window.confirm("Are you sure you want to delete this reseve?")) {
      axios.delete(`http://localhost:3006/api/reservations/${id}`)
        .then(() => loadReservations())
        .catch(err => console.error("Error while deleting the resrve:", err));
    }
  };


  return (
    <div className='Admin'>
      <button onClick={handleLogout} style={{ backgroundColor: '#ff4d4f', color: 'white', padding: '8px 12px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
        Logout
      </button>
      <h2>Booked Reseves</h2>
      <table border="1">
        <thead>
          <tr>
            <th> Name</th>
            <th>Phone</th>
            <th> Check up time</th>
            <th>Docotr</th>
            <th>Service</th>
            <th>Status</th>
            <th>Operation</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map(r => (
            <tr key={r.id}>
              <td>{r.patient_name}</td>
              <td>{r.phone}</td>
              <td>{r.appointment_time}</td>
              <td>{r.doctor_name}</td>
              <td>{r.problem}</td>
              <td>{r.status}</td>
              <td>
                <button onClick={() => updateStatus(r.id, 'visited')}>Confirm</button>
                <button onClick={() => updateStatus(r.id, 'cancelled')}>Cancel</button>
                <button onClick={() => deleteReservation(r.id)}>🗑 Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

// زیر جدول سرویس‌ها اضافه کنید
      <h3 style={{ marginTop: '30px' }}>➕ Add New Service</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.target);
          axios
            .post('http://localhost:3006/api/services', formData)
            .then(() => {
              loadServices();
              e.target.reset(); // فرم را ریست کن
            })
            .catch((err) => console.error('Error adding service:', err));
        }}
      >
        <input type="text" name="title" placeholder="Service Title" required />
        <input type="file" name="image" accept="image/*" required />
        <button type="submit">Add Service</button>
      </form>


      <h2 style={{ marginTop: "40px" }}> Service Management</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Title</th>
            <th>Photo</th>
            <th>Change Photo</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {services.map(service => (
            <tr key={service.id}>
              <td>
                <input
                  type="text"
                  defaultValue={service.title}
                  onChange={(e) => {
                    const newServices = services.map(s => {
                      if (s.id === service.id) {
                        return { ...s, title: e.target.value };
                      }
                      return s;
                    });
                    setServices(newServices);
                  }}
                />
              </td>
              <td>
                <img className='img1' src={`http://localhost:3006/${service.image_url}`} alt={service.title} width="100" />
              </td>
              <td>
                <input type="file" onChange={(e) => handleImageChange(e, service.id)} />
              </td>
              <td>
                <button onClick={() => deleteService(service.id)}>Delete</button>
                <button onClick={() => updateTitle(service.id, service.title)}> Save the text</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
