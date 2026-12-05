import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AppointmentFormFields from '../components/AppointmentFormFields';
import { createAppointment, getDoctors } from '../services/api';
import { validateAppointmentForm } from '../utils/validation';

const INITIAL_FORM = {
  patientName: '',
  age: '',
  gender: '',
  phone: '',
  email: '',
  doctorId: '',
  appointmentDate: '',
  appointmentTime: '',
  problem: '',
};

function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const preselectedDoctorId = searchParams.get('doctorId') || '';

  const [doctors, setDoctors] = useState([]);
  const [formData, setFormData] = useState({
    ...INITIAL_FORM,
    doctorId: preselectedDoctorId,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const data = await getDoctors();
        setDoctors(data);
      } catch (err) {
        setError('Unable to load doctors list. Please check backend connection.');
      }
    };

    loadDoctors();
  }, []);

  useEffect(() => {
    if (preselectedDoctorId) {
      setFormData((prev) => ({ ...prev, doctorId: preselectedDoctorId }));
    }
  }, [preselectedDoctorId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    const validationError = validateAppointmentForm(formData);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSubmitting(true);
      await createAppointment({
        ...formData,
        age: Number(formData.age),
      });

      setSuccessMessage('Appointment booked successfully! Status is currently Pending.');
      setFormData(INITIAL_FORM);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit appointment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section">
      <div className="container">
        <div className="form-card">
          <div style={{ marginBottom: '20px' }}>
            <h1 className="section-title">Book an Appointment</h1>
            <p className="section-subtitle">
              Fill in the patient details below to schedule your hospital visit.
            </p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {successMessage && (
            <div className="alert alert-success">
              <p>{successMessage}</p>
              <div style={{ marginTop: '10px' }}>
                <Link to="/appointments" className="btn btn-green btn-sm">
                  View in Manage Appointments
                </Link>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <AppointmentFormFields
              formData={formData}
              onChange={handleChange}
              doctors={doctors}
            />

            <div style={{ marginTop: '20px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Appointment'}
              </button>
              <Link to="/doctors" className="btn btn-outline">
                Check Doctor Timings
              </Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default BookAppointmentPage;
