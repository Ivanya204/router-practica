import { useState } from 'react'
import Boton from "../components/Calculator/Boton"
import InputText from '../components/Calculator/InputText'

function App() {

  const [numer1, setNumero1] = useState(0);
  const [numer2, setNumero2] = useState(0);
  const [resultado, setResultado] = useState(0);
  const sumar =()=>{
    let suma = numer1 + numer2
    setResultado(suma)
  }
  const restar=()=>{
    let resta = numer1 - numer2
    setResultado(resta)
  }
  
  const multiplicar=()=>{
    let multiplicar = numer1 * numer2
    setResultado(multiplicar)
  }
  const dividir =()=>{
    let dividir = numer1 / numer2
    setResultado (dividir)
  }

  

  return (
    <>
    <h1>Suma de dos numeros usando useState</h1>
    <InputText texto= "Numero 1" type= "number"
    value={numer1}
    onChange={(event) => setNumero1 (Number(event.target.value))}/>
    <InputText texto= "Numero 2" type= "number"
    value={numer2}
    onChange={(event) => setNumero2 (Number(event.target.value))}/>
    <Boton texto="Sumar" onClick={sumar}/>
    <Boton texto="Restar" onClick={restar}/>

    <Boton texto="Dividir" onClick={dividir}/>

    <Boton texto="Multiplicar" onClick={multiplicar}/>
    <p>Resultado: {resultado}</p>

    </>


  )
}

export default App
