import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DoctorCard from '../components/DoctorCard';
import { getDoctors } from '../services/api';

function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await getDoctors();
        setDoctors(data);
      } catch (err) {
        setError('Failed to load doctors. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h1 className="section-title">Our Doctors</h1>
            <p className="section-subtitle">
              Meet our qualified specialists and check their consultation timings
            </p>
          </div>
          <Link to="/book" className="btn btn-primary">
            Book Appointment
          </Link>
        </div>

        {loading && <p>Loading doctors...</p>}
        {error && <div className="alert alert-error">{error}</div>}

        {!loading && !error && doctors.length === 0 && (
          <div className="empty-state">No doctors are currently listed.</div>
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
  );
}

export default DoctorsPage;
