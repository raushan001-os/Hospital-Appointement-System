import { useState } from 'react';
import AppointmentFormFields from './AppointmentFormFields';
import { validateAppointmentForm } from '../utils/validation';

function EditAppointmentModal({ appointment, doctors, onClose, onSave }) {
  const [formData, setFormData] = useState({
    patientName: appointment.patientName || '',
    age: appointment.age || '',
    gender: appointment.gender || '',
    phone: appointment.phone || '',
    email: appointment.email || '',
    doctorId: appointment.doctorId?._id || appointment.doctorId || '',
    appointmentDate: appointment.appointmentDate || '',
    appointmentTime: appointment.appointmentTime || '',
    problem: appointment.problem || '',
    status: appointment.status || 'Pending',
  });

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const validationError = validateAppointmentForm(formData);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);
      await onSave(appointment._id, {
        ...formData,
        age: Number(formData.age),
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update appointment.');
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="edit-modal-title">
      <div className="modal-content">
        <div className="modal-header">
          <h2 id="edit-modal-title">Edit Appointment</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            &times;
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <AppointmentFormFields
            formData={formData}
            onChange={handleChange}
            doctors={doctors}
            showStatus={true}
          />

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditAppointmentModal;
