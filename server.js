const express = require('express');
const mongoose = require('./db');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(__dirname)); // serve frontend

// Model (simple)
const Reservation = mongoose.model('Reservation', {
  name: String,
  date: String
});

// GET all
app.get('/reservations', async (req, res) => {
  const data = await Reservation.find();
  res.json(data);
});

// ADD
app.post('/reservations', async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const newReservation = new Reservation(req.body);
    await newReservation.save();

    console.log("SAVED:", newReservation);

    res.json(newReservation);
  } catch (err) {
    console.error("ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE
app.delete('/reservations/:id', async (req, res) => {
  await Reservation.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

// open app
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(3000, () => {
  console.log('http://localhost:3000');
});