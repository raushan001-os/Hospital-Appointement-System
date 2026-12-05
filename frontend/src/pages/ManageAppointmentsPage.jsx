import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EditAppointmentModal from '../components/EditAppointmentModal';
import ViewAppointmentModal from '../components/ViewAppointmentModal';
import {
  deleteAppointment,
  getAppointments,
  getDoctors,
  updateAppointment,
} from '../services/api';

function ManageAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  // Search and Filter state
  const [filters, setFilters] = useState({
    search: '',
    doctorId: '',
    date: '',
    status: '',
  });

  // Modals state
  const [viewingAppointment, setViewingAppointment] = useState(null);
  const [editingAppointment, setEditingAppointment] = useState(null);

  const loadDoctors = async () => {
    try {
      const data = await getDoctors();
      setDoctors(data);
    } catch (err) {
      // Doctors filter dropdown fallback
    }
  };

  const loadAppointments = useCallback(async (activeFilters) => {
    try {
      setLoading(true);
      setError('');
      const data = await getAppointments(activeFilters);
      setAppointments(data);
    } catch (err) {
      setError('Failed to fetch appointments. Please ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDoctors();
  }, []);

  useEffect(() => {
    loadAppointments(filters);
  }, [filters, loadAppointments]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      doctorId: '',
      date: '',
      status: '',
    });
  };

  const handleStatusChange = async (appointmentId, newStatus) => {
    try {
      setError('');
      setFeedback('');
      const updated = await updateAppointment(appointmentId, { status: newStatus });
      setAppointments((prev) =>
        prev.map((item) => (item._id === appointmentId ? updated : item))
      );
      setFeedback(`Status updated to ${newStatus}.`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status.');
    }
  };

  const handleSaveEdit = async (appointmentId, updatedData) => {
    const updated = await updateAppointment(appointmentId, updatedData);
    setAppointments((prev) =>
      prev.map((item) => (item._id === appointmentId ? updated : item))
    );
    setEditingAppointment(null);
    setFeedback('Appointment updated successfully.');
  };

  const handleDelete = async (appointmentId, patientName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the appointment for "${patientName}"?`
    );
    if (!confirmed) return;

    try {
      setError('');
      setFeedback('');
      await deleteAppointment(appointmentId);
      setAppointments((prev) => prev.filter((item) => item._id !== appointmentId));
      setFeedback('Appointment deleted successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete appointment.');
    }
  };

  const pendingCount = appointments.filter((a) => a.status === 'Pending').length;
  const confirmedCount = appointments.filter((a) => a.status === 'Confirmed').length;
  const cancelledCount = appointments.filter((a) => a.status === 'Cancelled').length;

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <h1 className="section-title">Manage Appointments</h1>
            <p className="section-subtitle">
              View, search, filter, update status, edit, or delete booked appointments
            </p>
          </div>
          <Link to="/book" className="btn btn-primary">
            + New Appointment
          </Link>
        </div>

        {/* Summary Stats */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-label">Showing Appointments</div>
            <div className="stat-value">{appointments.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Pending</div>
            <div className="stat-value">{pendingCount}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Confirmed</div>
            <div className="stat-value">{confirmedCount}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Cancelled</div>
            <div className="stat-value">{cancelledCount}</div>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="filter-bar">
          <div className="form-group">
            <label htmlFor="search-patient">Search Patient Name</label>
            <input
              id="search-patient"
              type="text"
              name="search"
              className="form-control"
              placeholder="Type patient name..."
              value={filters.search}
              onChange={handleFilterChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="filter-doctor">Filter by Doctor</label>
            <select
              id="filter-doctor"
              name="doctorId"
              className="form-control"
              value={filters.doctorId}
              onChange={handleFilterChange}
            >
              <option value="">All Doctors</option>
              {doctors.map((doctor) => (
                <option key={doctor._id} value={doctor._id}>
                  {doctor.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="filter-date">Filter by Date</label>
            <input
              id="filter-date"
              type="date"
              name="date"
              className="form-control"
              value={filters.date}
              onChange={handleFilterChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="filter-status">Filter by Status</label>
            <select
              id="filter-status"
              name="status"
              className="form-control"
              value={filters.status}
              onChange={handleFilterChange}
            >
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <button type="button" className="btn btn-outline" onClick={handleResetFilters}>
              Clear Filters
            </button>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {feedback && <div className="alert alert-success">{feedback}</div>}

        {loading ? (
          <p>Loading appointments...</p>
        ) : appointments.length === 0 ? (
          <div className="empty-state">
            <p>No appointments found matching your criteria.</p>
            <div style={{ marginTop: '12px' }}>
              <Link to="/book" className="btn btn-primary btn-sm">
                Book an Appointment
              </Link>
            </div>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="appointments-table">
              <thead>
                <tr>
                  <th>Patient Name</th>
                  <th>Doctor Name</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Phone Number</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appointment) => (
                  <tr key={appointment._id}>
                    <td>
                      <strong>{appointment.patientName}</strong>
                      <span className="subtext">
                        {appointment.age} yrs, {appointment.gender}
                      </span>
                    </td>
                    <td>
                      {appointment.doctorId?.name || 'N/A'}
                      {appointment.doctorId?.specialization && (
                        <span className="subtext">{appointment.doctorId.specialization}</span>
                      )}
                    </td>
                    <td>{appointment.appointmentDate}</td>
                    <td>{appointment.appointmentTime}</td>
                    <td>{appointment.phone}</td>
                    <td>
                      <div className="status-cell">
                        <span className={`status-badge status-${appointment.status}`}>
                          {appointment.status}
                        </span>
                        <select
                          aria-label={`Change status for ${appointment.patientName}`}
                          className="status-select"
                          value={appointment.status}
                          onChange={(e) => handleStatusChange(appointment._id, e.target.value)}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </td>
                    <td>
                      <div className="actions-cell">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => setViewingAppointment(appointment)}
                        >
                          View
                        </button>
                        <button
                          type="button"
                          className="btn btn-green btn-sm"
                          onClick={() => setEditingAppointment(appointment)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            handleDelete(appointment._id, appointment.patientName)
                          }
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {viewingAppointment && (
          <ViewAppointmentModal
            appointment={viewingAppointment}
            onClose={() => setViewingAppointment(null)}
          />
        )}

        {editingAppointment && (
          <EditAppointmentModal
            appointment={editingAppointment}
            doctors={doctors}
            onClose={() => setEditingAppointment(null)}
            onSave={handleSaveEdit}
          />
        )}
      </div>
    </section>
  );
}

export default ManageAppointmentsPage;
