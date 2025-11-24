function ProductCard({ product }) {
  return (
    <div style={styles.card}>
      <img
        src={product.images?.[0]}
        alt={product.title}
        style={styles.image}
      />
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <strong>Precio: ${product.price}</strong>
    </div>
  );
}

const styles = {
  card: {
    background: "#000",
    padding: 15,
    borderRadius: "10px",
    border: "1px solid #ddd",
  },
  image: {
    width: "100%",
    height: 180,
    objectFit: "cover",
    borderRadius: "10px",
  },
};

export default ProductCard;
