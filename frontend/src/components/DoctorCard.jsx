import { Link } from 'react-router-dom';

function DoctorCard({ doctor }) {
  return (
    <div className="card doctor-card">
      <div>
        <h3 className="doctor-name">{doctor.name}</h3>
        <span className="doctor-spec">{doctor.specialization}</span>

        <div className="doctor-details" style={{ marginTop: '14px' }}>
          <p>
            <strong>Available Days:</strong> {doctor.availableDays}
          </p>
          <p>
            <strong>Consultation Time:</strong> {doctor.availableTime}
          </p>
        </div>
      </div>

      <Link to={`/book?doctorId=${doctor._id}`} className="btn btn-green">
        Book Appointment
      </Link>
    </div>
  );
}

export default DoctorCard;
