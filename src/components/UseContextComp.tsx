import { useContext } from "react";
import UseContextElement from "./UseContextElement";
import { DatoContext } from "../context/DataContext";

const UseContextComp = () => {
  const dato = useContext(DatoContext);
  return(<><h3>Enviando el contexto</h3>
    <DatoContext.Provider value={dato}>
      <UseContextElement/>
    </DatoContext.Provider>
  </>);
}

export default UseContextComp;