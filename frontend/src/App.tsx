import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import Home from './pages/Home';
import CrudPage from './pages/CrudPage';

interface Room {
  id: number;
  room_number: string;
  room_type: string;
  price_per_night: string;
  is_available: boolean;
}

const API_URL = 'http://127.0.0.1:8000/api/rooms/';

function App() {
  const [rooms, setRooms] = useState<Room[]>([]);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await axios.get<Room[]>(API_URL);
      setRooms(response.data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  return (
      <div className="max-w-2xl mx-auto p-6 font-sans">
        <h1 className="text-3xl font-bold mb-4">🏨 Hotel Management App</h1>
        
        {/* Navigation Bar */}
        <nav className="mb-6 pb-3 border-b flex gap-4">
          <Link to="/" className="text-blue-600 font-bold hover:underline">
            Home
          </Link>
          <Link to="/crud" className="text-red-600 font-bold hover:underline">
            ⚙️ CRUD Dashboard
          </Link>
        </nav>

        {/* Routes setup */}
        <Routes>
          <Route path="/" element={<Home rooms={rooms} />} />
          <Route path="/crud" element={<CrudPage rooms={rooms} setRooms={setRooms} apiUrl={API_URL} />} />
        </Routes>
      </div>
    
  );
}

export default App; 