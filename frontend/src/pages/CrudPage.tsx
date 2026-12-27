import React , {useState} from 'react';
import axios from 'axios';

interface Room {
    id: number;
    room_number :string;
    room_type :string;
    price_per_night : string;
    is_available : boolean;    
}

interface CrudPageProps {
    rooms: Room[];
    setRooms :React.Dispatch<React.SetStateAction<Room[]>>;
    apiUrl : string;

}

export default function CrudPage( {rooms, setRooms, apiUrl} : CrudPageProps) {
    const [roomNumber, setRoomNumber] = useState('');
    const [roomType, setRoomType] = useState('Single');
    const [price, setPrice] = useState('');


    const handleCreate = async (e:React.FormEvent) => {
        e.preventDefault();
        if (!roomNumber || !price ) return;
        try{
            const response = await axios.post<Room>(apiUrl, {
                room_number :roomNumber,
                room_type: roomType,
                price_per_night : price,
                is_Available :true,
            });
            setRooms([ response.data, ...rooms]);
            setRoomNumber('');
            setPrice('');
        } catch(error){
            console.error('Error creating room :', error);
            alert('Error creating room. Ensure the room number is unique and all fields are filled correctly.');
        }
    };

    const toggleStatus = async( room :Room) => {
        try{
            const response = await axios.patch<Room>(`${apiUrl}${room.id}`, {
                is_available : !room.is_available,
            });
            setRooms(rooms.map((r) => (r.id ===room.id ? response.data :r)));
        }catch(error){
            console.error('Error updating status :', error);
        }   
    };

    const deleteRoom = async( id :number) =>{
        try{
            await axios.delete(`$apiUrl}${id}/`);
            setRooms(rooms.filter((r) =>(r.id != id)));
        }catch(error){
            console.error('Error deleting room :', error);
        }
    };
  return (
    <div>
        <h1>Room Management</h1>

        <form onSubmit = {handleCreate} className = "bg-gray-50 p-4 rounded-md mb-6 border-gray-200">
            <h1 className = "text-lg font-semibold mb-3 text-gray-700">Add New Room</h1>

            <div className="flex gap-3 mb-3">
          <input
            type="text"
            placeholder="Room Number"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
            className="border p-2 rounded flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <select 
            value={roomType} 
            onChange={(e) => setRoomType(e.target.value)} 
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="Single">Single</option>
            <option value="Double">Double</option>
            <option value="Suite">Suite</option>
          </select>
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border p-2 rounded flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <button type="submit" className="bg-green-600 text-white font-semibold px-4 py-2 rounded hover:bg-green-700 transition">
          Add Room
        </button>
      </form>

      {/* Read, Update, Delete List */}
      <h3 className="text-lg font-semibold mb-3 text-gray-700">Manage Existing Rooms</h3>
      <div className="space-y-3">
        {rooms.length === 0 ? (
          <p className="text-gray-500 italic">No rooms created yet.</p>
        ) : (
          rooms.map((room) => (
            <div
              key={room.id}
              className={`flex justify-between items-center p-4 border rounded-md shadow-sm ${
                room.is_available ? 'bg-white' : 'bg-red-50'
              }`}
            >
              <div>
                <strong className="text-gray-900">Room {room.room_number}</strong> ({room.room_type}) - ${room.price_per_night}/night 
                <span className={`ml-2 text-xs font-bold px-2 py-1 rounded ${room.is_available ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'}`}>
                  {room.is_available ? '🟢 Available' : '🔴 Occupied'}
                </span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => toggleStatus(room)} 
                  className="bg-yellow-500 text-white px-3 py-1 text-sm rounded hover:bg-yellow-600 transition cursor-pointer"
                >
                  Toggle Status
                </button>
                <button 
                  onClick={() => deleteRoom(room.id)} 
                  className="bg-red-600 text-white px-3 py-1 text-sm rounded hover:bg-red-700 transition cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      
    </div>
    </div>
  );
}
