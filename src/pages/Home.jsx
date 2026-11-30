import { useState, useEffect } from "react";

//Home Page Component
export default function Home() {

  //Stores the posts and the new post input
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem("posts");
    return savedPosts ? JSON.parse(savedPosts) : [];
  });
  const [newPost, setNewPost] = useState("");
  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);
  const author = localStorage.getItem("userEmail");

  //Function to create a new post
  function createPost() {
    if (newPost.trim() === "") return;

    const post = {
      id: crypto.randomUUID(),
      author: author,
      content: newPost.trim(),
      date: new Date().toLocaleString(),
    };

    setPosts(previous => [post, ...previous]);
    setNewPost("");
  }
//Displays the homepage
  return (
    <div className="home-page">
      <h1>Home</h1>

      <div className="create-post">
        <h3>Create Post</h3>

        <textarea
          placeholder="Write a post..."
          value={newPost}
          onChange={e => setNewPost(e.target.value)}
        />

        <button onClick={createPost}>
          Post
        </button>
      </div>

      <hr />

      {posts.map((post, index) => (
        <div className="post" key={post.id}>
          <small>
            <h3>{post.author}</h3>
            {new Date(post.date).toLocaleString()}
          </small>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
}