import React from "react";
import "./ServiceCard.css"; // CSS for hover, borders, colors

export default function ServiceCard({ service, onBook }) {
  return (
    <div className="service-card">
      <h3>{service.title}</h3>
      <p><strong>Category:</strong> {service.category}</p>
      <p><strong>Price:</strong> {service.price} ETH</p>
      <p><strong>Status:</strong> {service.status}</p>
      {onBook && (
        <button className="book-btn" onClick={() => onBook(service)}>
          Book
        </button>
      )}
    </div>
  );
}
