import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Phone, Mail, Hash, CreditCard, CheckCircle, Plane } from 'lucide-react';

const Booking = () => {
  const { flightId } = useParams();
  const navigate = useNavigate();
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingStep, setBookingStep] = useState(1); // 1: Passenger Info, 2: Payment, 3: Success

  const [passengers, setPassengers] = useState([{
    name: '',
    age: '',
    gender: 'Male',
    contactNo: '',
    seatNumber: Math.floor(Math.random() * 100) + 1
  }]);

  const [payment, setPayment] = useState({
    amount: 0,
    modeOfTransaction: 'UPI',
    status: 'SUCCESSFUL'
  });

  useEffect(() => {
    const fetchFlight = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/flight/${flightId}`);
        setFlight(response.data.data);
        setPayment(prev => ({ ...prev, amount: response.data.data.price }));
      } catch (err) {
        console.error('Error fetching flight details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFlight();
  }, [flightId]);

  const handlePassengerChange = (index, e) => {
    const { name, value } = e.target;
    const updatedPassengers = [...passengers];
    updatedPassengers[index] = { ...updatedPassengers[index], [name]: value };
    setPassengers(updatedPassengers);
  };

  const addPassenger = () => {
    setPassengers([...passengers, {
      name: '',
      age: '',
      gender: 'Male',
      contactNo: '',
      seatNumber: Math.floor(Math.random() * 100) + 1
    }]);
  };

  const removePassenger = (index) => {
    if (passengers.length > 1) {
      const updatedPassengers = passengers.filter((_, i) => i !== index);
      setPassengers(updatedPassengers);
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingStep(2);
  };

  const processPayment = async () => {
    try {
      // Create unified Booking data structure as expected by backend
      const bookingData = {
        flight: { id: parseInt(flightId) },
        status: 'BOOKED',
        passenger: passengers.map(p => ({
          ...p,
          age: parseInt(p.age),
          contactNo: parseInt(p.contactNo)
        })),
        payment: {
          ...payment,
          amount: flight.price * passengers.length
        }
      };
      
      const response = await axios.post('http://localhost:8080/booking', bookingData);
      
      if (response.data.statusCode === 201) {
        setBookingStep(3);
      } else {
        throw new Error(response.data.message || 'Booking failed');
      }
    } catch (err) {
      alert(`Booking failed: ${err.response?.data?.message || err.message}`);
      console.error(err);
    }
  };

  if (loading) return <div className="p-12 text-center">Loading flight details...</div>;
  if (!flight) return <div className="p-12 text-center text-red-600">Flight not found.</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Progress Stepper */}
      <div className="mb-10">
        <div className="flex items-center justify-center space-x-4">
          <div className={`flex items-center justify-center w-10 h-10 rounded-full ${bookingStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'} font-bold`}>1</div>
          <div className={`w-16 h-1 ${bookingStep >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
          <div className={`flex items-center justify-center w-10 h-10 rounded-full ${bookingStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'} font-bold`}>2</div>
          <div className={`w-16 h-1 ${bookingStep >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
          <div className={`flex items-center justify-center w-10 h-10 rounded-full ${bookingStep >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'} font-bold`}>3</div>
        </div>
        <div className="flex justify-center space-x-12 mt-2 text-sm font-medium text-gray-500">
           <span>Passenger</span>
           <span className="pl-4">Payment</span>
           <span className="pl-6">Confirm</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {bookingStep === 1 && (
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <User className="mr-2 text-blue-600" /> Passenger Details
            </h2>
            <form onSubmit={handleBookingSubmit} className="space-y-6">
              {passengers.map((p, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl border border-gray-100 relative shadow-sm hover:shadow transition-shadow">
                  {passengers.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => removePassenger(index)}
                      className="absolute top-4 right-4 text-red-500 hover:text-red-700 font-bold text-sm bg-red-50 hover:bg-red-100 px-3 py-1 rounded-full transition-colors"
                    >
                      Remove
                    </button>
                  )}
                  <h3 className="text-lg font-bold mb-4 text-blue-900 border-b border-gray-200 pb-2">Passenger {index + 1}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-800 mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter full name"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 transition-all outline-none text-black placeholder-gray-400 bg-white"
                        required
                        value={p.name}
                        onChange={(e) => handlePassengerChange(index, e)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-800 mb-2">Age</label>
                      <input
                        type="number"
                        name="age"
                        placeholder="Enter age"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 transition-all outline-none text-black placeholder-gray-400 bg-white"
                        required
                        value={p.age}
                        onChange={(e) => handlePassengerChange(index, e)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-800 mb-2">Gender</label>
                      <select 
                        name="gender"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 transition-all outline-none text-black bg-white"
                        value={p.gender}
                        onChange={(e) => handlePassengerChange(index, e)}
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-800 mb-2">Contact Number</label>
                      <input
                        type="tel"
                        name="contactNo"
                        placeholder="Enter contact number"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 transition-all outline-none text-black placeholder-gray-400 bg-white"
                        required
                        value={p.contactNo}
                        onChange={(e) => handlePassengerChange(index, e)}
                      />
                    </div>
                  </div>
                </div>
              ))}
              
              <button 
                type="button" 
                onClick={addPassenger}
                className="w-full border-2 border-dashed border-blue-300 text-blue-600 font-bold py-4 rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-center space-x-2"
              >
                <User className="w-5 h-5 mx-2" />
                Add Another Passenger
              </button>
              
              <div className="bg-blue-50 p-6 rounded-xl flex items-center justify-between border border-blue-100">
                <div>
                  <p className="text-sm text-blue-800 font-bold uppercase tracking-wider">Selected Flight</p>
                  <p className="text-lg font-bold text-blue-900">{flight.airline}</p>
                  <p className="text-sm text-blue-600 font-medium">{flight.source} → {flight.destination}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl text-blue-900 font-bold mb-1">Total: {passengers.length} × ₹{flight.price}</p>
                  <p className="text-3xl font-black text-blue-900">₹{flight.price * passengers.length}</p>
                </div>
              </div>

              <button type="submit" className="w-full bg-blue-600 text-white font-black py-4 rounded-xl hover:bg-blue-700 shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                PROCEED TO PAYMENT
              </button>
            </form>
          </div>
        )}

        {bookingStep === 2 && (
          <div className="p-8 text-center">
            <CreditCard className="mx-auto h-16 w-16 text-blue-600 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Payment Summary</h2>
            <p className="text-gray-500 mb-8">Click below to finalize your payment of ₹{flight.price * passengers.length}</p>
            
            <div className="bg-gray-50 p-6 rounded-xl mb-8 text-left max-w-sm mx-auto">
              <div className="flex justify-between mb-2">
                <span>Passengers:</span>
                <span className="font-bold">{passengers.length}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Total Amount:</span>
                <span className="font-bold">₹{flight.price * passengers.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Method:</span>
                <span className="font-bold">UPI</span>
              </div>
            </div>

            <button onClick={processPayment} className="w-full max-w-sm bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-colors">
              Pay Now & Confirm
            </button>
          </div>
        )}

        {bookingStep === 3 && (
          <div className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
            <p className="text-gray-500 mb-8 text-lg">Your flight from {flight.source} to {flight.destination} has been booked successfully.</p>
            
            <button onClick={() => navigate('/my-bookings')} className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors">
              View My Bookings
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
