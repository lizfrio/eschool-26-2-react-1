function CardList({ cards }) {
  if (cards.length === 0) return <p>Ничего не найдено</p>;
  return (
    <div>
      {cards.map(card => (
        <div key={card.id} style={{ border: '1px solid #ccc', margin: '5px', padding: '5px' }}>
          <h3>{card.title}</h3>
          <p>{card.description}</p>
        </div>
      ))}
    </div>
  );
}

export default CardList;