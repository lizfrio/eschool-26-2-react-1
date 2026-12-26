function Card({ title, description, children }) {
  return (
    <div style={{ border: '1px solid black', padding: '10px', margin: '10px' }}>
      <h3>{title}</h3>
      <p>{description}</p>
      <div>{children}</div>
    </div>
  );
}

export default Card;