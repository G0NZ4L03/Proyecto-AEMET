// Recibe los props (loading y error) del padre (app)
const StatusMessage = ({ loading, error }) => {
  
  // Compruebo si estamos cargando
  if (loading) {
    // Entonces devolveriamos un mensaje de carga 
    return (
      <div className="status-message status-loading">
        <p>Conectando con el servidor...</p>
      </div>
    );
  }

  // Compruebo si error no es null (osea en caso de que tenga algo), entramos aqui
  if (error) {
    // Devolvemos un mensaje de error con el texto del error que nos paso el backend 
    return (
      <div className="status-message status-error">
        <p><strong>Error:</strong> {error}</p>
      </div>
    );
  }

  //Si no esta ni cargando ni hay error, devolvemos null que seria como no hacer o no pintar nada
  return null;
};

export default StatusMessage;