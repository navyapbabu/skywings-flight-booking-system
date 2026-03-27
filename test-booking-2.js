const fs = require('fs');
const axios = require('axios');

async function check() {
  try {
    const res = await axios.get('http://localhost:8080/booking');
    const bookings = res.data.data;
    const lastBooking = bookings[bookings.length - 1];
    
    fs.writeFileSync('../check.json', JSON.stringify(lastBooking, null, 2));
    
    const passengerRes = await axios.get(`http://localhost:8080/booking/passenger/${lastBooking.id}`);
    fs.writeFileSync('../check-passengers.json', JSON.stringify(passengerRes.data, null, 2));
    console.log("Done writing check files");
  } catch(e) {
    console.log(e.message);
  }
}
check();
