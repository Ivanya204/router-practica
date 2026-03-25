import { useState } from 'react';
import Boton from '../components/TodoList/Boton';
import InputText from '../components/TodoList/InputText';

function App() {
  const [tarea, setTarea] = useState('');
  const [listadoTareas, setListadoTareas] = useState([]);

  const agregarTarea = () => {
    setListadoTareas([...listadoTareas, tarea]);
    setTarea('');
  };

  const eliminarTarea = (index) => {
    const nuevoListado = listadoTareas.filter((_, i) => i !== index);
    setListadoTareas(nuevoListado);
  };

  return (
    <>
      <h1>TODO: Listado de tareas</h1>
      <InputText
        texto="Tarea"
        type="text"
        value={tarea}
        onChange={(e) => setTarea(e.target.value)}
      />
      <Boton texto="Agregar Tarea" onClick={agregarTarea} />
      <ul>
  {listadoTareas.map((tarea, index) => (
    <li key={index}>
      {tarea}
      <Boton texto="Eliminar Tarea" onClick={() => eliminarTarea(index)} />
    </li>
  ))}
</ul>
    </>
  );
}

export default App;