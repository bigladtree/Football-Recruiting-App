import { useState } from "react";

//Home Page Component
export default function Home() {

  //Stores the posts and the new post input
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");

  //Function to create a new post
  function createPost() {
    if (newPost.trim() === "") return;

    setPosts([newPost.trim(), ...posts]);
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
        <div className="post" key={index}>
          <p>{post}</p>
        </div>
      ))}
    </div>
  );
}