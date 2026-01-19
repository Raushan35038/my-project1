import ServiceCard from "../components/ServiceCard";

export default function ServiceList() {
  const services = JSON.parse(localStorage.getItem('services')) || [];

  function requestService(index) {
  const wallets = JSON.parse(localStorage.getItem("wallets")) || {};
  const client = localStorage.getItem("user") || "client";
  const provider = "freelancer"; // assuming single provider demo

  const servicePrice = services[index].price;

  if ((wallets[client] || 0) < servicePrice) {
    alert("Insufficient balance!");
    return;
  }

  // Deduct from client
  wallets[client] -= servicePrice;

  // Add to provider
  wallets[provider] = (wallets[provider] || 5) + servicePrice;

  localStorage.setItem("wallets", JSON.stringify(wallets));

  // Update service status
  services[index].status = "Requested";
  localStorage.setItem("services", JSON.stringify(services));

  alert("Service Requested & Payment Simulated!");
  window.location.reload();
}

  return (
    <div style={{ padding: '20px' }}>
      <h2>Available Services</h2>

      {services.length === 0 && <p>No services available.</p>}

      {services.map((service, index) => (
        <ServiceCard
          key={index}
          service={service}
          onRequest={() => requestService(index)}
        />
      ))}
    </div>
  );
}
