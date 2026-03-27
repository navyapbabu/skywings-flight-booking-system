import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Ticket, Calendar, Plane, CreditCard, ChevronRight } from 'lucide-react';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get('http://localhost:8080/booking');
        setBookings(response.data.data);
      } catch (err) {
        console.error('Error fetching bookings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) return <div className="p-12 text-center">Loading your bookings...</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">My Bookings</h1>
          <p className="text-gray-500 mt-1">Manage your upcoming and past flight reservations.</p>
        </div>
        <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-bold text-sm">
          {bookings.length} Bookings
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm p-16 text-center border-2 border-dashed border-gray-200">
          <Ticket className="mx-auto h-16 w-16 text-gray-300 mb-4" />
          <h3 className="text-xl font-bold text-gray-900">No bookings found</h3>
          <p className="text-gray-500 mt-2">You haven't booked any flights yet. Start exploring now!</p>
          <a href="/" className="inline-block mt-8 bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700">
            Search Flights
          </a>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100">
              <div className="p-6 md:flex items-center justify-between">
                <div className="flex items-center space-x-6 mb-4 md:mb-0">
                  <div className="h-14 w-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                    <Plane className="h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">{booking.flight?.airline || 'SkyWings'}</h4>
                    <span className="text-sm font-medium text-blue-600">Booking ID: #{booking.id}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-8">
                  <div className="text-center md:text-left">
                    <p className="text-xs uppercase font-bold text-gray-400 tracking-wider">Date</p>
                    <p className="font-bold text-gray-800">{new Date(booking.bookingDate).toLocaleDateString()}</p>
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-xs uppercase font-bold text-gray-400 tracking-wider">Status</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                      booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                  <div className="text-center md:text-left">
                    <p className="text-xs uppercase font-bold text-gray-400 tracking-wider">Passengers</p>
                    <p className="font-bold text-gray-800">{booking.passenger?.length || 1}</p>
                  </div>
                  <button className="h-10 w-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors">
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </div>
              </div>
              
              <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Payment Status: <span className="text-green-600 font-medium ml-1">Paid</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  {booking.flight?.source} to {booking.flight?.destination}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
