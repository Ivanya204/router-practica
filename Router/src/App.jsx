
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import StudentsForm from './pages/StudentForm.jsx';
import Calculator from './pages/Calculator.jsx';
import TwentyComponents from './pages/Components20.jsx';
import TodoList from './pages/TodoList.jsx';
import ProfileCard from './pages/Card.jsx';
import NavBar from './components/NavBar/NavBar.jsx';

function App() {

  return (
    <>
    <NavBar/>
      <Router>
        <Routes>
          <Route path="/twenty-components" element={<TwentyComponents />} />
          <Route path="/card" element={<ProfileCard nombre={"Mario Iván"} edad={18} profesion={"Desarrollador de software"} ciudad={"San Salvador"} fotoUrl={"../src/assets/images.jpg"}/>} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/todo-list" element={<TodoList />} />
          <Route path="/students" element={<StudentsForm />} />
        </Routes>
      </Router>
    </>
  )
}

export default App