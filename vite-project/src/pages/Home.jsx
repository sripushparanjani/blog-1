import { Link } from "react-router-dom";

export default function Home({ blogs }) {
  return (
    <div>
      <h1>All Blogs</h1>
      {blogs.map((blog) => (
        <div key={blog.id} style={{ border: "1px solid #ddd", padding: "10px", margin: "10px 0" }}>
          <h2>{blog.title}</h2>
          <p>{blog.description.slice(0, 50)}...</p>
          <Link to={`/blog/${blog.id}`}>Read More</Link>
        </div>
      ))}
    </div>
  );
}
