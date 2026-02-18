import { useState } from 'react';
// Aqui recibimos la función onSearch desde el padre (app)
const SearchForm = ({ onSearch }) => {
  
  // Guardamos la opcion que ha elegido el usuario en el desplegable, lo incializo vacio
  const [selectedCode, setSelectedCode] = useState('');

  // Uso una lista cerrada con el codigo INE de la API de AEMET y el respectivo nombre de cada ciudad
  const cities = [
    { name: 'Selecciona una ciudad...', code: '' },
    { name: 'Cartagena', code: '30016' },
    { name: 'Madrid', code: '28079' },
    { name: 'Barcelona', code: '08019' },
    { name: 'Valencia', code: '46250' },
    { name: 'Sevilla', code: '41091' },
    { name: 'Bilbao', code: '48020' },
    // Incluyo esta ultima opcion para la correccion del caso de error
    { name: 'PROBAR ERROR (Código falso)', code: '99999' }
  ];

  // Funcion de buscar tiempo al pulsar el boton
  const handleSubmit = (e) => {
    // e.preventDefault() evitamos que el navegador recargue la pagina para no perder los datos.
    e.preventDefault();

    // Comprobamos si hay una ciudad seleccionada y llamamos a la funcion del padre en base al codigo
    if (selectedCode) {
      onSearch(selectedCode); 
    } else {
      // En caso de no haber nada seleccionado, mando un alert pidiendole al usuario que seleccione alguna ciudad
      alert("Elige una ciudad primero");
    }
  };

  return (
    // Asignamos la función handleSubmit al evento onSubmit del formulario
    <form onSubmit={handleSubmit} className="search-form">
      
      {/* Desplegable */}
      <select 
        value={selectedCode}
        // Cada vez que se cambie la opcion, actualizamos el valor en selectedCode
        onChange={(e) => setSelectedCode(e.target.value)}
        className="city-select"
      >
        {/* Recorremos la lista de ciudades con un map para crear las opciones en el html */}
        {cities.map((city) => (
          <option key={city.code} value={city.code}>
            {city.name}
          </option>
        ))}
      </select>

      {/* boton */}
      <button type="submit" className="search-button">
        Buscar Tiempo
      </button>

    </form>
  );
};

export default SearchForm;