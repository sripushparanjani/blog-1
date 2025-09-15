import { useState } from "react";

export default function AddBlog({ blogs, setBlogs }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBlog = { id: blogs.length + 1, title, description, image };
    setBlogs([...blogs, newBlog]);
    setTitle("");
    setDescription("");
    setImage("");
  };

  return (
    <div>
      <h1>Add a New Blog</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}>
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="file"
          onChange={(e) => {
            const reader = new FileReader();
            reader.onload = () => setImage(reader.result);
            if (e.target.files[0]) reader.readAsDataURL(e.target.files[0]);
          }}
        />

        <button type="submit" style={{ background: "blue", color: "white", padding: "8px", border: "none" }}>
          Add Blog
        </button>
      </form>
    </div>
  );
}
