
// Importamos useState para los datos y useEffect para la carga automatica
// los componentes hijos y el css
import React, { useState, useEffect } from 'react';

import Header from './components/Header';
import SearchForm from './components/SearchForm';
import StatusMessage from './components/StatusMessage';
import WeatherCard from './components/WeatherCard';

import './App.css';

function App() {
  
  // Aqui se guardan los datos del tiempo en json cuando lleguen, de mientras se inicializa en null
  const [weatherData, setWeatherData] = useState(null);
  
  // Booleano de si estamos esperando los datos o no, por defecto no
  const [loading, setLoading] = useState(false);
  
  // En caso de haber un fallo, lo mostramos, por defecto esta vacio
  const [error, setError] = useState(null);


  // Funcion asincrona para pedir los datos
  const handleSearch = async (codigo) => {

    // Activamos el modo cargando, borramos errores viejos y limpiamos la tarjeta anterior
    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      // Conexion con el backend, llamamos a nuestro servidor (localhost:3000), no a AEMET directamente
      // Con await esperamos a recibir la respuesta
      const response = await fetch(`http://localhost:3000/api/tiempo/${codigo}`);
      
      // Convertimos la respuesta a json
      const data = await response.json();

      // Hacemos la comprobacion de los datos recibidos
      if (data.success) {
        // Si es true, guardamos los datos del tiempo en weatherData
        setWeatherData(data.data);
      } else {
        // Si es false, cogemos el mensaje de error que nos da el backend
        setError(data.error);
      }

      // Gestion de errores
    } catch (err) {
      // Si el servidor está apagado fetch falla y asignamos este error
      setError("No se puede conectar con el Servidor Backend");
    } finally {
      // Al acabar, desactivamos el modo cargando
      setLoading(false);
    }
  };

  // Aqui hago uso del useEffect para cargar datos automaticamente 1 vez al abrir la pagina
  // En este caso uso el codigo de Cartagena y es la ciudad que se cargará siempre al iniciar la pagina
  useEffect(() => {
    handleSearch('30016'); 
  }, []); // Los corchetes vacíos se encargan de que solo se ejecute al inicio


  // Montaje de los componentes en la web
  return (
    // Uso la clase para centrar todo y dar margenes en el css
    <div className="app-container">
      
      {/* 1 Cabecera */}
      <Header />

      {/* 2 Formulario de Búsqueda con la función handleSearch para que pueda usarla*/}
      <SearchForm onSearch={handleSearch} />

      {/* 3 Mensajes de Estado con los estados de cargando y error para saber que mostrar*/}
      <StatusMessage loading={loading} error={error} />
      
      {/* 4 Tarjeta para mostrar los resultados del tiempo y si no tiene datos no muestra nada*/}
      <WeatherCard weatherData={weatherData} />

    </div>
  );
}

export default App;