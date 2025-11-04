import { useContext } from "react";
import { DatoContext } from "../context/DataContext";

const UseContextElement = () => {

  return (<>
    <p>
      Dato recibido mediante UseContext:
    </p>
    <p>
      <em>
        {useContext(DatoContext)}
      </em>
    </p>
  </>);
}

export default UseContextElement;