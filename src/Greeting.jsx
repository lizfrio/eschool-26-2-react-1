function Greeting({ name, changed }) {
  return (
    <p>
      {changed
        ? `Привет, у тебя поменялось имя, теперь ты ${name}!`
        : `Привет, ${name}!`}
    </p>
  );
}

export default Greeting;