import Header from './Header';
import Container from './Container';
import Card from './Card';
import BookOrder from './BookOrder';
import CardsControlled from './CardsControlled';
import CardsUncontrolled from './CardsUncontrolled';
import Timer from './Timer';
import Quotes from './Quotes';

function App() {
  return (
    <div>
      <Header />
      <Container />
      <Card title="Карточка 1" description="Описание 1">Текст</Card>
      <Card title="Карточка 2" description="Описание 2" />
      <Card title="Карточка 3" description="Описание 3">Ещё текст</Card>
      <Card title="Карточка 4" description="Описание 4" />
      <Card title="Карточка 5" description="Описание 5">Что-то</Card>
      <Card title="Карточка 6" description="Описание 6" />
      <hr />
      <BookOrder />
      <hr />
      <CardsControlled />
      <hr />
      <CardsUncontrolled />
      <hr />
      <Timer />
      <hr />
      <Quotes />
    </div>
  );
}

export default App;