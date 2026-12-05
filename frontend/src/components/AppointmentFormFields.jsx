import { getTodayDateString } from '../utils/validation';

function AppointmentFormFields({ formData, onChange, doctors, showStatus = false }) {
  const minDate = getTodayDateString();

  return (
    <div className="form-grid">
      <div className="form-group">
        <label htmlFor="patientName">
          Patient Name <span className="required-star">*</span>
        </label>
        <input
          id="patientName"
          type="text"
          name="patientName"
          className="form-control"
          placeholder="Enter patient full name"
          value={formData.patientName}
          onChange={onChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="age">
          Age <span className="required-star">*</span>
        </label>
        <input
          id="age"
          type="number"
          name="age"
          className="form-control"
          placeholder="e.g. 28"
          min="1"
          max="120"
          value={formData.age}
          onChange={onChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="gender">
          Gender <span className="required-star">*</span>
        </label>
        <select
          id="gender"
          name="gender"
          className="form-control"
          value={formData.gender}
          onChange={onChange}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="phone">
          Phone Number <span className="required-star">*</span>
        </label>
        <input
          id="phone"
          type="tel"
          name="phone"
          className="form-control"
          placeholder="e.g. 9876543210"
          value={formData.phone}
          onChange={onChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          className="form-control"
          placeholder="patient@example.com"
          value={formData.email}
          onChange={onChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="doctorId">
          Select Doctor <span className="required-star">*</span>
        </label>
        <select
          id="doctorId"
          name="doctorId"
          className="form-control"
          value={formData.doctorId}
          onChange={onChange}
          required
        >
          <option value="">Choose a doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor._id} value={doctor._id}>
              {doctor.name} ({doctor.specialization})
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="appointmentDate">
          Appointment Date <span className="required-star">*</span>
        </label>
        <input
          id="appointmentDate"
          type="date"
          name="appointmentDate"
          className="form-control"
          min={minDate}
          value={formData.appointmentDate}
          onChange={onChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="appointmentTime">
          Appointment Time <span className="required-star">*</span>
        </label>
        <input
          id="appointmentTime"
          type="time"
          name="appointmentTime"
          className="form-control"
          value={formData.appointmentTime}
          onChange={onChange}
          required
        />
      </div>

      {showStatus && (
        <div className="form-group full-width">
          <label htmlFor="status">Appointment Status</label>
          <select
            id="status"
            name="status"
            className="form-control"
            value={formData.status}
            onChange={onChange}
          >
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      )}

      <div className="form-group full-width">
        <label htmlFor="problem">Problem / Reason for Visit</label>
        <textarea
          id="problem"
          name="problem"
          className="form-control"
          placeholder="Briefly describe symptoms or reason for consultation"
          value={formData.problem}
          onChange={onChange}
        />
      </div>
    </div>
  );
}

export default AppointmentFormFields;
