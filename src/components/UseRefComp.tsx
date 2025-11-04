import { useRef } from "react";

const UseRefComp = () => {
  const fechaRef = useRef<HTMLInputElement>(null);

  const fechaHoy = () => {
    const hoy = new Date();
    //console.log(hoy);
    const fecha = `${hoy.getFullYear()}-${hoy.getMonth() + 1}-${hoy.getDate() < 10 ? "0" + hoy.getDate() : hoy.getDate()}`;
    //console.log(fecha);
    fechaRef.current!.value = fecha;
  }

  return (<>
    <h3>Manipulación del DOOM</h3>
    <p>Selector de fecha</p>
    <input type="date" ref={fechaRef} />
    <hr />
    <button onClick={() => { fechaRef.current?.focus(); }}>
      Enfocar campo fecha
    </button>
    <button onClick={() => { console.log(fechaRef.current!.value) }}>
      Ver fecha actual en consola
    </button>
    <button onClick={fechaHoy}>
      Asignarle la fecha de hoy
    </button>
  </>);
}

export default UseRefComp;