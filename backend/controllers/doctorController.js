const Doctor = require('../models/Doctor');

// GET /api/doctors - Fetch all doctors
const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: 1 });
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch doctors', error: error.message });
  }
};

// POST /api/doctors - Add a new doctor
const createDoctor = async (req, res) => {
  try {
    const { name, specialization, availableDays, availableTime } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Doctor name is required' });
    }
    if (!specialization || !specialization.trim()) {
      return res.status(400).json({ message: 'Specialization is required' });
    }
    if (!availableDays || !availableDays.trim()) {
      return res.status(400).json({ message: 'Available days are required' });
    }
    if (!availableTime || !availableTime.trim()) {
      return res.status(400).json({ message: 'Available time is required' });
    }

    const doctor = await Doctor.create({
      name: name.trim(),
      specialization: specialization.trim(),
      availableDays: availableDays.trim(),
      availableTime: availableTime.trim(),
    });

    res.status(201).json(doctor);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const firstError = Object.values(error.errors)[0]?.message || 'Validation error';
      return res.status(400).json({ message: firstError });
    }
    res.status(500).json({ message: 'Failed to create doctor', error: error.message });
  }
};

module.exports = {
  getDoctors,
  createDoctor,
};
