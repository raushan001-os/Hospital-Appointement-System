const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Doctor = require('./models/Doctor');
const sampleDoctors = require('./data/sampleDoctors');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hospital_appointments';

async function seedDoctors() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    const existingCount = await Doctor.countDocuments();
    if (existingCount === 0) {
      await Doctor.insertMany(sampleDoctors);
      console.log(`Seeded ${sampleDoctors.length} sample doctors.`);
    } else {
      console.log(`Database already has ${existingCount} doctors. Skipping seed.`);
    }

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding doctors:', error.message);
    process.exit(1);
  }
}

seedDoctors();
