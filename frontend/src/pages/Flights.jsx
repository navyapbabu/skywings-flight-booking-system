import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plane, Calendar, MapPin, IndianRupee } from 'lucide-react';

const Flights = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const sourceFilter = params.get('source')?.toLowerCase().trim() || '';
  const destinationFilter = params.get('destination')?.toLowerCase().trim() || '';

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:8080/flight');
        setFlights(response.data.data);
      } catch (err) {
        setError('Failed to fetch flights. Please ensure the backend server is running.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchFlights();
  }, []);

  const filteredFlights = flights.filter((flight) => {
    const matchSource = sourceFilter
      ? flight.source?.toLowerCase().includes(sourceFilter)
      : true;
    const matchDestination = destinationFilter
      ? flight.destination?.toLowerCase().includes(destinationFilter)
      : true;
    return matchSource && matchDestination;
  });

  const isFiltered = sourceFilter || destinationFilter;

  if (loading) return <div className="p-8 text-center text-xl text-gray-600">Loading flights...</div>;
  if (error) return <div className="p-8 text-center text-xl text-red-600">{error}</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-black">
          {isFiltered
            ? `Flights from "${params.get('source')}" to "${params.get('destination')}"`
            : 'Available Flights'}
        </h1>
        {isFiltered && (
          <button
            onClick={() => navigate('/flights')}
            className="mt-2 text-sm text-blue-600 hover:underline"
          >
            ← Clear search &amp; show all flights
          </button>
        )}
      </div>
      
      {filteredFlights.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-lg shadow-sm">
          <Plane className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-bold text-black">No flights found</h3>
          <p className="mt-1 text-gray-700">
            {isFiltered
              ? `No flights available from "${params.get('source')}" to "${params.get('destination')}".`
              : 'There are currently no flights available in the system.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredFlights.map((flight) => (
            <div key={flight.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    {flight.airline}
                  </span>
                  <span className="text-2xl font-bold text-black flex items-center">
                    <IndianRupee className="h-5 w-5 mr-1" />
                    {flight.price}
                  </span>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-gray-600">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-gray-500 uppercase">From</span>
                      <span className="text-lg font-bold text-gray-900">{flight.source}</span>
                      <span className="text-sm">{new Date(flight.departureDateTime).toLocaleString()}</span>
                    </div>
                    <Plane className="h-6 w-6 text-blue-500 transform rotate-45" />
                    <div className="flex flex-col text-right">
                      <span className="text-sm font-medium text-gray-500 uppercase">To</span>
                      <span className="text-lg font-bold text-gray-900">{flight.destination}</span>
                      <span className="text-sm">{new Date(flight.arrivalDateTime).toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {flight.totalSeats} seats available
                    </span>
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                <button 
                  onClick={() => navigate(`/book/${flight.id}`)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Flights;

