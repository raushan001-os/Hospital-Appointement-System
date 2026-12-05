import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DoctorCard from '../components/DoctorCard';
import { getDoctors } from '../services/api';

function HomePage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await getDoctors();
        setDoctors(data);
      } catch (err) {
        setError('Unable to load doctors list. Please check if the server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  return (
    <div>
      {/* Welcome / Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-card">
            <span className="hero-tag">Trusted Healthcare &amp; Patient Care</span>
            <h1>Welcome to GreenCare Hospital</h1>
            <p>
              We provide compassionate, reliable, and affordable medical care for you and your family.
              Schedule your consultation with our experienced doctors in just a few simple steps.
            </p>
            <div className="hero-actions">
              <Link to="/book" className="btn btn-primary">
                Book Appointment
              </Link>
              <Link to="/doctors" className="btn btn-outline">
                View All Doctors
              </Link>
              <Link to="/appointments" className="btn btn-green">
                Manage Appointments
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Basic Hospital Information */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Hospital Information</h2>
              <p className="section-subtitle">Essential details for patients and visitors</p>
            </div>
          </div>

          <div className="grid-3">
            <div className="card info-card">
              <h3>Location &amp; Address</h3>
              <p>120 Health Avenue, Care City - 560001</p>
              <p>Easy access via main road with free patient parking.</p>
            </div>

            <div className="card info-card green-top">
              <h3>OPD &amp; Visiting Hours</h3>
              <p>Outpatient Clinic: Mon - Sat, 09:00 AM - 06:00 PM</p>
              <p>Emergency &amp; Trauma Care: Open 24/7</p>
            </div>

            <div className="card info-card">
              <h3>Contact &amp; Helpline</h3>
              <p>Appointment Desk: +91 98765 00100</p>
              <p>Email: care@greencarehospital.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* Available Doctors Preview */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Available Doctors</h2>
              <p className="section-subtitle">
                Choose a specialist and book your appointment online
              </p>
            </div>
            <Link to="/doctors" className="btn btn-outline">
              See Full Directory
            </Link>
          </div>

          {loading && <p>Loading available doctors...</p>}
          {error && <div className="alert alert-error">{error}</div>}

          {!loading && !error && doctors.length === 0 && (
            <div className="empty-state">No doctors found.</div>
          )}

          {!loading && !error && doctors.length > 0 && (
            <div className="grid-3">
              {doctors.map((doctor) => (
                <DoctorCard key={doctor._id} doctor={doctor} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
