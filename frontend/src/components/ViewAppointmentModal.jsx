function ViewAppointmentModal({ appointment, onClose }) {
  if (!appointment) return null;

  const doctorName = appointment.doctorId?.name || 'N/A';
  const doctorSpec = appointment.doctorId?.specialization || '';

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="view-modal-title">
      <div className="modal-content">
        <div className="modal-header">
          <h2 id="view-modal-title">Appointment Details</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            &times;
          </button>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <span className="detail-label">Patient Name</span>
            <span className="detail-value">{appointment.patientName}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Status</span>
            <span className="detail-value">
              <span className={`status-badge status-${appointment.status}`}>
                {appointment.status}
              </span>
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Age / Gender</span>
            <span className="detail-value">
              {appointment.age} yrs / {appointment.gender}
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Phone Number</span>
            <span className="detail-value">{appointment.phone}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Email</span>
            <span className="detail-value">{appointment.email || 'Not provided'}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Doctor</span>
            <span className="detail-value">
              {doctorName}
              {doctorSpec ? ` (${doctorSpec})` : ''}
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Appointment Date</span>
            <span className="detail-value">{appointment.appointmentDate}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Appointment Time</span>
            <span className="detail-value">{appointment.appointmentTime}</span>
          </div>

          <div className="detail-item full-width">
            <span className="detail-label">Problem / Reason for Visit</span>
            <span className="detail-value">{appointment.problem || 'Not specified'}</span>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ViewAppointmentModal;
