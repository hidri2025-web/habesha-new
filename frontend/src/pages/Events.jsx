import { useEffect, useState } from "react";
import axios from "axios";

function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/events")
      .then(res => setEvents(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6 grid grid-cols-3 gap-4">
      {events.map(e => (
        <div key={e.id} className="border rounded p-4 shadow">
          <h2 className="font-bold text-lg">{e.title}</h2>
          <p>{e.description}</p>
          <p className="text-sm">{e.date} | {e.location}</p>
          <button className="bg-green-500 text-white px-3 py-1 rounded mt-2">RSVP</button>
        </div>
      ))}
    </div>
  );
}

export default Events;
