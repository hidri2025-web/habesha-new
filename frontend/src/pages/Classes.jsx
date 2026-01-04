import { useEffect, useState } from "react";
import axios from "axios";

function Classes() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/classes")
      .then(res => setClasses(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6 grid grid-cols-3 gap-4">
      {classes.map(cls => (
        <div key={cls.id} className="border rounded p-4 shadow">
          <h2 className="font-bold">{cls.title}</h2>
          <p>{cls.description}</p>
          <p>Instructor: {cls.instructor}</p>
          <p>Date: {cls.date}</p>
          <p>Fee: ${cls.fee}</p>
          <button className="bg-blue-500 text-white px-3 py-1 rounded mt-2">Join Class</button>
        </div>
      ))}
    </div>
  );
}

export default Classes;
