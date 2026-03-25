import React from 'react';

const Card = ({ name, age, work, city }) => {
  return (
    <div className="card">
      <h3 className="card-name">{name}</h3>
      <p className="card-age">Edad: {age} años</p>
      <p className="card-work">Trabajo: {work}</p>
      <p className="card-city">Ciudad: {city}</p>
    </div>
  );
};

export default Card;