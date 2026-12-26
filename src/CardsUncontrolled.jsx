import { useState, useRef } from 'react';
import CardList from './CardList';

const initialCards = [
  { id: 1, title: 'Солнечный свет', description: 'Доходит до Земли за 8 минут 20 секунд.' },
  { id: 2, title: 'Юпитер', description: 'В Юпитере поместилось бы больше 1300 Земель.' },
  { id: 3, title: 'Нейтронная звезда', description: 'Чайная ложка ее вещества весит миллиарды тонн.' },
  { id: 4, title: 'Луна', description: 'Удаляется от Земли на 3,8 см в год.' },
  { id: 5, title: 'Сатурн', description: 'Кольца состоят из льда и пыли.' },
  { id: 6, title: 'Венера', description: 'Самая горячая планета.' },
  { id: 7, title: 'Марс', description: 'Там есть гора Олимп.' },
  { id: 8, title: 'Меркурий', description: 'Самый близкий к Солнцу.' },
];

function CardsUncontrolled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const filtered = initialCards.filter(card =>
    card.title.toLowerCase().includes(query.toLowerCase()) ||
    card.description.toLowerCase().includes(query.toLowerCase())
  );

  const clear = () => {
    setQuery('');
    inputRef.current.value = '';
    inputRef.current.focus();
  };

  return (
    <div>
      <h2>Карточки (неконтролируемый)</h2>
      <input ref={inputRef} onChange={e => setQuery(e.target.value)} placeholder="Фильтр" />
      <button onClick={clear}>Очистить</button>
      <CardList cards={filtered} />
    </div>
  );
}

export default CardsUncontrolled;