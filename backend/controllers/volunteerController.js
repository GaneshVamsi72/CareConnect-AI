import Volunteer from '../models/Volunteer.js';

export const registerVolunteer = async (req, res) => {
  try {
    const { name, email, phone, skills, availability, motivation } = req.body;

    const newVolunteer = new Volunteer({
      name,
      email,
      phone,
      skills,
      availability,
      motivation
    });

    await newVolunteer.save();

    res.status(201).json({ message: 'Volunteer registered successfully', volunteer: newVolunteer });
  } catch (error) {
    res.status(500).json({ message: 'Error registering volunteer', error: error.message });
  }
};

export const getVolunteers = async (req, res) => {
  try {
    const volunteers = await Volunteer.find().sort({ createdAt: -1 });
    res.status(200).json(volunteers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching volunteers', error: error.message });
  }
};
