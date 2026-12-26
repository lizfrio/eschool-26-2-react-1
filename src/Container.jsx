import { useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';

const names = ['Аня', 'Боб', 'Кот', 'Маша', 'Ваня'];

function Container() {
  const [name, setName] = useState(() => names[0]);
  const [changed, setChanged] = useState(false);

  const changeName = () => {
    let newName = name;
    while (newName === name) {
      newName = names[Math.floor(Math.random() * names.length)];
    }
    setName(newName);
    setChanged(true);
  };

  return (
    <div>
      <Greeting name={name} changed={changed} />
      <NameChangeButton onNameChange={changeName} />
    </div>
  );
}

export default Container;