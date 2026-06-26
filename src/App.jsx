import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/posts"
        );

        setPosts(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  const visiblePosts = showAll ? posts : posts.slice(0, 10);

  return (
    <div className="container">
      <h1>Posts App</h1>

      <h3>Total Posts: {posts.length}</h3>

      <div className="posts-list">
        {visiblePosts.map((post) => (
          <div className="card" key={post.id}>
            <h2>{post.title}</h2>
            <hr />
            <p>{post.body}</p>
          </div>
        ))}
      </div>

      <button onClick={() => setShowAll(!showAll)} className="btn">
        {showAll ? "Show Less" : "Show All"}
      </button>
    </div>
  );
}

export default App;