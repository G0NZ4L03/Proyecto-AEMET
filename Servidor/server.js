// Importar dependencias
const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Crear aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors()); // Permitir peticiones desde cualquier origen
app.use(express.json()); // Parsear JSON en el body de las peticiones

// Ruta principal de bienvenida
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Bienvenido a la API Backend',
    endpoints: {
      '/api/ejemplo': 'Obtiene datos de ejemplo de una API externa',
      '/api/usuarios': 'Obtiene lista de usuarios de ejemplo',
      '/api/usuario/:id': 'Obtiene un usuario específico por ID'
    }
  });
});

// EJEMPLO 1: Endpoint que consulta a una API externa y devuelve los datos
app.get('/api/ejemplo', async (req, res) => {
  try {
    // Hacer petición a API externa (JSONPlaceholder como ejemplo)
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');

    // Verificar si la respuesta es correcta
    if (!response.ok) {
      throw new Error(`Error en la API externa: ${response.status}`);
    }

    // Convertir respuesta a JSON
    const data = await response.json();

    // Devolver los datos al cliente
    res.json({
      success: true,
      data: data
    });

  } catch (error) {
    console.error('Error al consultar la API:', error.message);
    res.status(500).json({
      success: false,
      error: 'Error al obtener los datos de la API externa',
      detalles: error.message
    });
  }
});

// EJEMPLO 2: Endpoint que obtiene una lista de recursos
app.get('/api/usuarios', async (req, res) => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const usuarios = await response.json();

    res.json({
      success: true,
      total: usuarios.length,
      data: usuarios
    });

  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Error al obtener usuarios'
    });
  }
});

// EJEMPLO 3: Endpoint con parámetros dinámicos
app.get('/api/usuario/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const usuario = await response.json();

    res.json({
      success: true,
      data: usuario
    });

  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Error al obtener el usuario'
    });
  }
});

// EJEMPLO 4: Endpoint con query parameters (para filtros, búsquedas, etc.)
app.get('/api/posts', async (req, res) => {
  try {
    // Obtener parámetros de consulta (ej: /api/posts?userId=1)
    const { userId } = req.query;

    let url = 'https://jsonplaceholder.typicode.com/posts';

    // Si se proporciona userId, filtrar por ese usuario
    if (userId) {
      url += `?userId=${userId}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const posts = await response.json();

    res.json({
      success: true,
      total: posts.length,
      filtros: { userId: userId || 'ninguno' },
      data: posts
    });

  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Error al obtener posts'
    });
  }
});



//   Consulta del tiempo a AEMET

app.get('/api/tiempo/:codigo', async (req, res) => {
  try {
    // Recojo el codigo del municipio del front y tmb la API de .env
    const codigoMunicipio = req.params.codigo;
    const miClave = process.env.AEMET_API_KEY;

    // Creo la url para pedir el cod del municipio y añadiendo la API
    const urlAemet = `https://opendata.aemet.es/opendata/api/prediccion/especifica/municipio/diaria/${codigoMunicipio}/?api_key=${miClave}`;

    // Hago una peticion y esperamos hasta tener la URL de los datos
    const respuesta1 = await fetch(urlAemet);

    // Compruebo si ha habido fallo en la peticion
    if (!respuesta1.ok) {
      // En caso de haber fallo, envio un mensaje de error al front
      return res.status(respuesta1.status).json({ error: 'Error al conectar con AEMET' });
    }

    // Si no ha habido error y llegamos aqui, cogemos los datos para ponerlos en formato json
    const datosIniciales = await respuesta1.json();

    // Si tenemos un error 404 (no encontrado) paramos y devolvemos al front el mensaje siguiente
    if (datosIniciales.estado === 404 || !datosIniciales.datos) {
      return res.status(404).json({ error: 'El código de municipio no existe o es inválido' });
    }

    // Con la 1a llamada no conseguimos el tiempo, sino un bloque de datos
    // Por lo que hacemos esta segunda llamada para buscar el tiempo en esos datos que tenemos
    const urlDatosReales = datosIniciales.datos;

    // Los pedimos, esperamos a tenerlos y los pasamos a formato json
    const respuesta2 = await fetch(urlDatosReales);
    const tiempoFinal = await respuesta2.json();

    // Una vez tengo todo, le envio los datos limpios al frint
    res.json({
      success: true,
      data: tiempoFinal
    });

  } catch (error) {
    // Controlo cualquier error mayor para avisar al frontend
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});




// Ruta para manejar endpoints no encontrados
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint no encontrado'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📝 Documentación disponible en http://localhost:${PORT}`);
});
