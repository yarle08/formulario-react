import React, { useRef } from 'react';

function Formulario() {
  const nombreRef = useRef(null);
  const cedulaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nombre = nombreRef.current.value;
    const cedula = cedulaRef.current.value;
    alert(`Nombre: ${nombre}\nCédula: ${cedula}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Nombre:</label>
        <input type="text" ref={nombreRef} />
      </div>
      <div>
        <label>Cédula:</label>
        <input type="text" ref={cedulaRef} />
      </div>
      <button type="submit">Enviar</button>
    </form>
  );
}

export default Formulario;
