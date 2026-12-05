export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateAppointmentForm(formData) {
  if (!formData.patientName || !formData.patientName.trim()) {
    return 'Patient name is required.';
  }

  const ageNum = Number(formData.age);
  if (!formData.age || Number.isNaN(ageNum) || !Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
    return 'Please enter a valid age between 1 and 120.';
  }

  if (!formData.gender) {
    return 'Please select a gender.';
  }

  if (!formData.phone || !formData.phone.trim()) {
    return 'Phone number is required.';
  }

  const phoneDigits = formData.phone.replace(/\D/g, '');
  if (!/^[0-9+\-\s()]+$/.test(formData.phone.trim()) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    return 'Please enter a valid phone number (10 to 15 digits).';
  }

  if (formData.email && formData.email.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      return 'Please enter a valid email address.';
    }
  }

  if (!formData.doctorId) {
    return 'Please select a doctor.';
  }

  if (!formData.appointmentDate) {
    return 'Appointment date is required.';
  }

  if (formData.appointmentDate < getTodayDateString()) {
    return 'Appointment date cannot be in the past.';
  }

  if (!formData.appointmentTime || !formData.appointmentTime.trim()) {
    return 'Appointment time is required.';
  }

  return '';
}
