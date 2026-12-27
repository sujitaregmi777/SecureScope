import React from 'react';

interface Rooms{
    id: number;
    room_number: string;
    room_type: string;
    price_per_night: string;
    is_available: boolean;
}

interface HomeProps {
    rooms: Rooms[];
}

export default function Home({rooms}: HomeProps) {
  return (
    <div>
        <h1>Welcome to Ramain Hotel </h1>
        <p>Browse our available rooms or go to the <strong>CRUD Dashboard</strong> to manage them.</p>
        <h2>Availabe rooms({rooms.length})</h2>
        <ul>
          {rooms.map((room) => (
            <li key = {room.id} style = {{marginBottom : '6px'}}>
              Room {room.room_number} - {room.room_type} - ${room.price_per_night}/night
              {''} [{room.is_available ? '🟢 Available' : '🔴 Booked'}]
              </li>
          ))}
        </ul>
      
    </div>
  );
}
