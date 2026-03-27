const axios = require("axios");

const testBooking = async () => {
  try {
    const bookingData = {
      flight: { id: 1 },
      status: 'BOOKED',
      passenger: [{
        name: "Navya Test",
        age: 25,
        gender: "Female",
        contactNo: 9876543210,
        seatNumber: 15
      }],
      payment: {
        amount: 5000,
        modeOfTransaction: 'UPI',
        status: 'SUCCESSFUL'
      }
    };
    
    console.log("Sending payload...");
    const response = await axios.post('http://localhost:8080/booking', bookingData);
    console.log("Response Status:", response.status);
    console.log("Response Data:", JSON.stringify(response.data, null, 2));
    
    // Check if the passenger was saved by fetching passengers
    const passengersResponse = await axios.get(`http://localhost:8080/booking/passenger/${response.data.data.id}`);
    console.log("Passengers for Booking:", JSON.stringify(passengersResponse.data, null, 2));
    
  } catch (error) {
    console.error("Error:", error.response ? JSON.stringify(error.response.data, null, 2) : error.message);
  }
};

testBooking();
