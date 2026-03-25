import React from 'react';
import Card from '../components/Card/Card';

function App() {
  const cardsData = [
    {
      name: 'Ana García',
      age: 28,
      work: 'Diseñadora UX',
      city: 'San Salvador',
    },
    {
      name: 'Luis Pérez',
      age: 34,
      work: 'Desarrollador Full Stack',
      city: 'Santa Ana',
    },
    {
      name: 'María López',
      age: 25,
      work: 'Ingeniera de Datos',
      city: 'Santa Tecla',
    },
  ];

  return (
    <div className="app-container">
      {cardsData.map((card, index) => (
        <Card
          key={index}
          name={card.name}
          age={card.age}
          work={card.work}
          city={card.city}
        />
      ))}
    </div>
  );
}

export default App;