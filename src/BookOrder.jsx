import { useState } from 'react';

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

function BookOrder() {
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState({ type: 'pickup', address: '', point: 'Точка 1', giftWrap: false });
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [sent, setSent] = useState(false);

  const updateBook = (id, patch) => {
    setBooks(books.map(b => (b.id === id ? { ...b, ...patch } : b)));
    setSent(false);
  };

  const updateDelivery = (patch) => {
    setDelivery({ ...delivery, ...patch });
    setSent(false);
  };

  const resetOrder = () => {
    setBooks(initialBooks);
    setDelivery({ type: 'pickup', address: '', point: 'Точка 1', giftWrap: false });
    setIsGift(false);
    setGiftNote('');
    setSent(false);
  };

  const booksCount = books.reduce((sum, b) => sum + b.qty, 0);
  const total = books.reduce((sum, b) => {
    const coverPrice = b.type === 'paper' && b.cover === 'hard' ? 200 : 0;
    return sum + b.qty * (b.price + coverPrice);
  }, 0) + (delivery.type === 'courier' && delivery.giftWrap ? 100 : 0);

  return (
    <div>
      <h2>Заказ книг</h2>
      {books.map(book => (
        <div key={book.id} style={{ border: '1px solid gray', margin: '8px', padding: '8px' }}>
          <h3>{book.title} — {book.author}</h3>
          <p>Цена: {book.price} ₽</p>
          <p>
            Количество: {book.qty}{' '}
            <button onClick={() => updateBook(book.id, { qty: Math.max(0, book.qty - 1) })}>−</button>
            <button onClick={() => updateBook(book.id, { qty: book.qty + 1 })}>+</button>
          </p>
          <label>
            Тип:{' '}
            <select value={book.type} onChange={e => updateBook(book.id, { type: e.target.value })}>
              <option value="paper">Бумажная</option>
              <option value="ebook">Электронная</option>
            </select>
          </label>
          {book.type === 'paper' && (
            <label>
              {' '}Обложка:{' '}
              <select value={book.cover} onChange={e => updateBook(book.id, { cover: e.target.value })}>
                <option value="soft">Мягкая</option>
                <option value="hard">Твёрдая (+200 ₽)</option>
              </select>
            </label>
          )}
        </div>
      ))}

      <h3>Доставка</h3>
      <label>
        <input type="radio" checked={delivery.type === 'pickup'} onChange={() => updateDelivery({ type: 'pickup' })} />
        Самовывоз
      </label>
      <label style={{ marginLeft: 10 }}>
        <input type="radio" checked={delivery.type === 'courier'} onChange={() => updateDelivery({ type: 'courier' })} />
        Курьер
      </label>

      {delivery.type === 'courier' ? (
        <div>
          <input placeholder="Адрес" value={delivery.address} onChange={e => updateDelivery({ address: e.target.value })} />
          <label>
            <input type="checkbox" checked={delivery.giftWrap} onChange={e => updateDelivery({ giftWrap: e.target.checked })} />
            Подарочная упаковка (+100 ₽)
          </label>
        </div>
      ) : (
        <div>
          <select value={delivery.point} onChange={e => updateDelivery({ point: e.target.value })}>
            <option>Точка 1</option>
            <option>Точка 2</option>
            <option>Точка 3</option>
          </select>
        </div>
      )}

      <h3>Подарок</h3>
      <label>
        <input type="checkbox" checked={isGift} onChange={e => { setIsGift(e.target.checked); setSent(false); }} />
        Это подарок
      </label>
      {isGift && (
        <textarea placeholder="Текст открытки" value={giftNote} onChange={e => { setGiftNote(e.target.value); setSent(false); }} />
      )}

      <h3>Итого</h3>
      <p>Книг: {booksCount}</p>
      <p>Сумма: {total} ₽</p>

      <button disabled={booksCount === 0} onClick={() => setSent(true)}>Оформить заказ</button>
      <button onClick={resetOrder} style={{ marginLeft: 10 }}>Сбросить</button>

      {sent && (
        <pre>{JSON.stringify({ books, delivery, isGift, giftNote }, null, 2)}</pre>
      )}
    </div>
  );
}

export default BookOrder;