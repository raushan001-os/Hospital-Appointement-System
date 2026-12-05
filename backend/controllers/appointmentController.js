const mongoose = require('mongoose');
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

const VALID_GENDERS = ['Male', 'Female', 'Other'];
const VALID_STATUSES = ['Pending', 'Confirmed', 'Cancelled'];

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isValidDateString(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

function isValidPhone(phone) {
  const value = String(phone).trim();
  const digitsOnly = value.replace(/\D/g, '');
  return /^[0-9+\-\s()]+$/.test(value) && digitsOnly.length >= 10 && digitsOnly.length <= 15;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function validateAppointmentPayload(payload, { isUpdate = false, existingDate = null } = {}) {
  const errors = [];

  if (!isUpdate || payload.patientName !== undefined) {
    if (!payload.patientName || !String(payload.patientName).trim()) {
      errors.push('Patient name is required.');
    }
  }

  if (!isUpdate || payload.age !== undefined) {
    const ageNum = Number(payload.age);
    if (payload.age === undefined || payload.age === '' || Number.isNaN(ageNum) || !Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
      errors.push('Age must be a valid whole number between 1 and 120.');
    }
  }

  if (!isUpdate || payload.gender !== undefined) {
    if (!payload.gender || !VALID_GENDERS.includes(payload.gender)) {
      errors.push('Gender must be Male, Female, or Other.');
    }
  }

  if (!isUpdate || payload.phone !== undefined) {
    if (!payload.phone || !String(payload.phone).trim()) {
      errors.push('Phone number is required.');
    } else if (!isValidPhone(payload.phone)) {
      errors.push('Phone number must be valid (10 to 15 digits).');
    }
  }

  if (payload.email !== undefined && String(payload.email).trim() !== '') {
    if (!isValidEmail(String(payload.email).trim())) {
      errors.push('Please enter a valid email address.');
    }
  }

  if (!isUpdate || payload.doctorId !== undefined) {
    if (!payload.doctorId) {
      errors.push('Doctor selection is required.');
    } else if (!mongoose.Types.ObjectId.isValid(payload.doctorId)) {
      errors.push('Selected doctor ID is invalid.');
    } else {
      const doctorExists = await Doctor.exists({ _id: payload.doctorId });
      if (!doctorExists) {
        errors.push('Selected doctor does not exist.');
      }
    }
  }

  if (!isUpdate || payload.appointmentDate !== undefined) {
    const dateStr = String(payload.appointmentDate || '').trim();
    if (!dateStr) {
      errors.push('Appointment date is required.');
    } else if (!isValidDateString(dateStr)) {
      errors.push('Appointment date must be a valid date (YYYY-MM-DD).');
    } else if (!isUpdate || dateStr !== existingDate) {
      if (dateStr < getTodayDateString()) {
        errors.push('Appointment date cannot be in the past.');
      }
    }
  }

  if (!isUpdate || payload.appointmentTime !== undefined) {
    if (!payload.appointmentTime || !String(payload.appointmentTime).trim()) {
      errors.push('Appointment time is required.');
    }
  }

  if (payload.status !== undefined && !VALID_STATUSES.includes(payload.status)) {
    errors.push('Status must be Pending, Confirmed, or Cancelled.');
  }

  return errors;
}

// GET /api/appointments - Fetch all appointments with optional search and filters
const getAppointments = async (req, res) => {
  try {
    const { search, doctorId, date, status } = req.query;
    const filter = {};

    if (search && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.patientName = { $regex: escaped, $options: 'i' };
    }

    if (doctorId && doctorId.trim()) {
      if (!mongoose.Types.ObjectId.isValid(doctorId.trim())) {
        return res.status(400).json({ message: 'Invalid doctorId filter' });
      }
      filter.doctorId = doctorId.trim();
    }

    if (date && date.trim()) {
      filter.appointmentDate = date.trim();
    }

    if (status && status.trim()) {
      if (!VALID_STATUSES.includes(status.trim())) {
        return res.status(400).json({ message: 'Invalid status filter' });
      }
      filter.status = status.trim();
    }

    const appointments = await Appointment.find(filter)
      .populate('doctorId', 'name specialization availableDays availableTime')
      .sort({ createdAt: -1 });

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch appointments', error: error.message });
  }
};

// GET /api/appointments/:id - Fetch a single appointment by ID
const getAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid appointment ID' });
    }

    const appointment = await Appointment.findById(id).populate(
      'doctorId',
      'name specialization availableDays availableTime'
    );

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch appointment', error: error.message });
  }
};

// POST /api/appointments - Book a new appointment
const createAppointment = async (req, res) => {
  try {
    const errors = await validateAppointmentPayload(req.body, { isUpdate: false });
    if (errors.length > 0) {
      return res.status(400).json({ message: errors[0], errors });
    }

    const appointment = await Appointment.create({
      patientName: String(req.body.patientName).trim(),
      age: Number(req.body.age),
      gender: req.body.gender,
      phone: String(req.body.phone).trim(),
      email: req.body.email ? String(req.body.email).trim().toLowerCase() : '',
      doctorId: req.body.doctorId,
      appointmentDate: String(req.body.appointmentDate).trim(),
      appointmentTime: String(req.body.appointmentTime).trim(),
      problem: req.body.problem ? String(req.body.problem).trim() : '',
      status: req.body.status || 'Pending',
    });

    const populated = await Appointment.findById(appointment._id).populate(
      'doctorId',
      'name specialization availableDays availableTime'
    );

    res.status(201).json(populated);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const firstError = Object.values(error.errors)[0]?.message || 'Validation error';
      return res.status(400).json({ message: firstError });
    }
    res.status(500).json({ message: 'Failed to book appointment', error: error.message });
  }
};

// PUT /api/appointments/:id - Update appointment details or status
const updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid appointment ID' });
    }

    const existing = await Appointment.findById(id);
    if (!existing) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    const errors = await validateAppointmentPayload(req.body, {
      isUpdate: true,
      existingDate: existing.appointmentDate,
    });
    if (errors.length > 0) {
      return res.status(400).json({ message: errors[0], errors });
    }

    const updatableFields = [
      'patientName',
      'age',
      'gender',
      'phone',
      'email',
      'doctorId',
      'appointmentDate',
      'appointmentTime',
      'problem',
      'status',
    ];

    for (const field of updatableFields) {
      if (req.body[field] !== undefined) {
        if (field === 'age') {
          existing.age = Number(req.body.age);
        } else if (field === 'email') {
          existing.email = String(req.body.email).trim().toLowerCase();
        } else if (typeof req.body[field] === 'string') {
          existing[field] = req.body[field].trim();
        } else {
          existing[field] = req.body[field];
        }
      }
    }

    await existing.save();

    const updated = await Appointment.findById(existing._id).populate(
      'doctorId',
      'name specialization availableDays availableTime'
    );

    res.status(200).json(updated);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const firstError = Object.values(error.errors)[0]?.message || 'Validation error';
      return res.status(400).json({ message: firstError });
    }
    res.status(500).json({ message: 'Failed to update appointment', error: error.message });
  }
};

// DELETE /api/appointments/:id - Delete an appointment
const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid appointment ID' });
    }

    const deleted = await Appointment.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    res.status(200).json({ message: 'Appointment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete appointment', error: error.message });
  }
};

module.exports = {
  getAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment,
};
