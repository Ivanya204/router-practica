
import React from "react";

const InputText = ({ texto, type, value, onChange }) => {
  const inputId = `input-${texto}`; // genera un id único

  return (
    <>
      <label htmlFor={inputId}>{texto}</label>
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={onChange}
      />
    </>
  );
};

export default InputText;