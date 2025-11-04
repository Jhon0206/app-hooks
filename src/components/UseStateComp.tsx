import { useState } from "react";

const UseStateComp = () => {
  const [contador, setContador] = useState(0);

  return (<><h3>Contador</h3>
    <p>Valor del contador: <b>{contador}</b></p>
    <div>
      <button onClick={() => setContador(contador + 1)}>Aumentar en 1</button>
    </div>
    <div>
      <button onClick={() => setContador(contador - 1)}>Reducir en 1</button>
    </div>
    <div>
      <button onClick={() => setContador(0)}>Reiniciar en 0</button>
    </div>
  </>)

}

export default UseStateComp;