import { useEffect, useState } from "react";
import axios from "axios";

function Forum() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/forum")
      .then(res => setPosts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6 space-y-4">
      {posts.map(post => (
        <div key={post.id} className="border rounded p-4 shadow">
          <h2 className="font-bold">{post.title}</h2>
          <p className="text-sm">By: {post.author}</p>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}

export default Forum;
