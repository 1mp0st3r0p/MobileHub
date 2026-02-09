import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ProductDetails() {
  const { id } = useParams();
  const [p, setP] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => setP(res.data));
  }, []);

  if (!p) return null;

  return (
    <div style={styles.page}>
      <img src={p.image} style={styles.img} />
      <div>
        <h1>{p.name}</h1>
        <h2>Rs. {p.price}</h2>
        <p>High quality original product from MobileHub.</p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#121212",
    minHeight: "100vh",
    color: "#eee",
    padding: 40,
    display: "flex",
    gap: 40
  },
  img: {
    width: 300,
    objectFit: "contain"
  }
};
