import { Greeting } from "./components/saludar";
import { NameList } from "./components/Lista";
import { BasicForm } from "./components/Form";
import { LiveInput } from "./components/Escribir";
import { CounterCalc } from "./components/Calculo";

function App() {
  const friends = ["Kmberly ", "Jeimy ", "Nicole", "Nayma ", "Gabi"];

  return (
    <div>
      <Greeting username="Kimberly" />
      <h3>Mis Amiguitos</h3>
      <NameList items={friends} />
      <h3>Formulario</h3>
      <BasicForm />
      <h3>Entrada Dinámica</h3>
      <LiveInput />
      <h3>Calculadora</h3>
      <CounterCalc />
    </div>
  );
}

export default App;
