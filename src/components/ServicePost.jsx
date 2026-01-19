import { useState } from "react";

export default function ServicePost() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState("");
  const [price, setPrice] = useState("");
  const [delivery, setDelivery] = useState("");

  const categories = [
    "Web Development",
    "Mobile App Development",
    "Graphic Design",
    "Digital Marketing",
    "Content Writing",
    "Video & Animation",
    "UI/UX Design",
    "Data Analysis / Data Science",
    "SEO & SEM",
    "Translation & Languages",
    "Business Consulting"
  ];

  function createService() {
    if (!title || !category || !description || !skills || !price || !delivery) {
      alert("Please fill all fields!");
      return;
    }

    const services = JSON.parse(localStorage.getItem("services")) || [];

    services.push({
      title,
      category,
      description,
      skills,
      price,
      delivery,
      status: "Available"
    });

    localStorage.setItem("services", JSON.stringify(services));
    alert("Service Post Created Successfully");

    // Clear form
    setTitle(""); 
    setCategory(""); 
    setDescription(""); 
    setSkills(""); 
    setPrice(""); 
    setDelivery("");
  }

  return (
    <div style={{
      backgroundColor: "white",
      padding: "25px",
      borderRadius: "12px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
    }}>
      <h3 style={{ color: "#0d6efd", marginBottom: "15px" }}>Create a Service Post</h3>

      <input
        placeholder="Service Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      />

      <select
        value={category}
        onChange={e => setCategory(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      >
        <option value="">Select Category</option>
        {categories.map((cat, index) => (
          <option key={index} value={cat}>{cat}</option>
        ))}
      </select>

      <textarea
        placeholder="Brief Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      />

      <input
        placeholder="Skills (comma separated)"
        value={skills}
        onChange={e => setSkills(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      />

      <input
        placeholder="Starting Price (ETH)"
        value={price}
        onChange={e => setPrice(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      />

      <input
        placeholder="Estimated Delivery (days)"
        value={delivery}
        onChange={e => setDelivery(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "15px", borderRadius: "5px", border: "1px solid #ccc" }}
      />

      <button
        onClick={createService}
        style={{
          padding: "10px 25px",
          backgroundColor: "#198754",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Publish Service
      </button>
    </div>
  );
}
