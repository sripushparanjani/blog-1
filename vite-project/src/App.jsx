import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BlogDetail from "./pages/BlogDetail";
import AddBlog from "./pages/AddBlog";

function App() {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "Hello World", description: "hello blog 1.", image: "" },
  ]);

  return (
    <Router>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home blogs={blogs} />} />
          <Route path="/blog/:id" element={<BlogDetail blogs={blogs} />} />
          <Route path="/add" element={<AddBlog blogs={blogs} setBlogs={setBlogs} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
