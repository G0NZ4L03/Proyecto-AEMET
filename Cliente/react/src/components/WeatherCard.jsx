// Le paso el json entero de los datos obtenidos del backend (weatherData)
const WeatherCard = ({ weatherData }) => {
  
  // Como weatherData es null al principio, si lo intentaramos leer daria fallo
  // Por eso le indico que si no hay datos no pintamos nada
  if (!weatherData) return null;

  // Extraemos los datos del array, el municipio que buscamos siempre es el [0]
  const datosMunicipio = weatherData[0]; 
  
  // Dentro del municipio, nos interesa el tiempo de hoy que es el primero
  const prediccionHoy = datosMunicipio.prediccion.dia[0];

  return (
    <div className="weather-card">
      
      {/*Pintamos el nombre del pueblo y la provincia como titulo */}
      <h2 className="weather-title">
         {datosMunicipio.nombre} ({datosMunicipio.provincia})
      </h2>
      
      {/* Pintamos la fecha que viene en el objeto de hoy */}
      <p className="weather-date">Fecha: {prediccionHoy.fecha}</p>

      <div className="weather-details">
        
        {/* Bloque de la temperatura */}
        <div className="detail-box">
          <h3>Temperatura</h3>
          {/* Cojo la temperatura.maxima y temperatura.minima de la prediccion */}
          <p>Máx: <span className="temp-max">{prediccionHoy.temperatura.maxima}ºC</span></p>
          <p>Mín: <span className="temp-min">{prediccionHoy.temperatura.minima}ºC</span></p>
        </div>

        {/* Bloque del cielo */}
        <div className="detail-box">
          <h3>Cielo</h3>
          {/* El estado del cielo tambien va por horas, cogemos el primer tramo [0]. Si la descripcion esta vacia, se asigna despejado por defecto */}
          <p>{prediccionHoy.estadoCielo[0].descripcion || 'Despejado'}</p>
        </div>
      
      </div>
    </div>
  );
};

export default WeatherCard;