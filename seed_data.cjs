const axios = require('axios');

const flights = [
  {
    airline: "Air India",
    source: "Delhi",
    destination: "Mumbai",
    departureDateTime: "2026-03-20T10:00:00",
    arrivalDateTime: "2026-03-20T12:00:00",
    totalSeats: 150,
    price: 5500.0
  },
  {
    airline: "IndiGo",
    source: "Bangalore",
    destination: "Hyderabad",
    departureDateTime: "2026-03-21T14:30:00",
    arrivalDateTime: "2026-03-21T15:45:00",
    totalSeats: 180,
    price: 3200.0
  },
  {
    airline: "SpiceJet",
    source: "Chennai",
    destination: "Kolkata",
    departureDateTime: "2026-03-22T08:15:00",
    arrivalDateTime: "2026-03-22T10:30:00",
    totalSeats: 120,
    price: 4800.0
  },
  {
    airline: "Vistara",
    source: "Mumbai",
    destination: "Delhi",
    departureDateTime: "2026-03-23T18:00:00",
    arrivalDateTime: "2026-03-23T20:15:00",
    totalSeats: 160,
    price: 6200.0
  }
];

async function seed() {
  for (const flight of flights) {
    try {
      const res = await axios.post('http://localhost:8080/flight', flight);
      console.log(`Successfully added flight: ${flight.airline} (${flight.source} -> ${flight.destination})`);
    } catch (err) {
      console.error(`Failed to add flight ${flight.airline}:`, err.response ? err.response.data : err.message);
    }
  }
}

seed();
