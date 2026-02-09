const products = [
  { id: 1, name: "iPhone 15", category: "Phones", image: "https://via.placeholder.com/150" },
  { id: 2, name: "Fast Charger", category: "Chargers", image: "https://via.placeholder.com/150" },
  { id: 3, name: "MacBook Pro", category: "Laptops", image: "https://via.placeholder.com/150" }
];

export default function Products() {
  return (
    <div className="page grid">
      {products.map(p => (
        <div className="card" key={p.id}>
          <img src={p.image} alt={p.name} />
          <h3>{p.name}</h3>
          <p>{p.category}</p>
        </div>
      ))}
    </div>
  );
}
