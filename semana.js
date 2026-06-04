const express = require('express');  //se invoca la libreria express//
const app = express();   // llama a todas las funciones de express de libreria//

//middelware: el uso de las librerias
app.use(express.json()); //servidor lee de html a json
app.use(express.urlencoded({ extended: true })); //de json a html

app.get('/', (req, res) => {  //get forma de envio de un navegador "/" url ppal/ruta dinamica. req:lo que recive el servidor. 
// res: lo que responde el servidor / res.sen lo que responde el servidor  
    res.send('<h1>¡hola esta es la ruta dinamica principal!</h1>');
});
app.get('/lunes', (req, res) => {  //get forma de envio de un navegador "/" url ppal/ruta dinamica. req:lo que recive el servidor. 
// res: lo que responde el servidor / res.sen lo que responde el servidor  
 res.send('<h1>¡dia lunes!</h1><br>informatica');
});
app.get('/martes', (req, res) => {  //get forma de envio de un navegador "/" url ppal/ruta dinamica. req:lo que recive el servidor. 
// res: lo que responde el servidor / res.sen lo que responde el servidor  
    res.send('<h1>¡dia martes!</h1><br>estructura de datos');
});
app.get('/miercoles', (req, res) => {  //get forma de envio de un navegador "/" url ppal/ruta dinamica. req:lo que recive el servidor. 
// res: lo que responde el servidor / res.sen lo que responde el servidor  
    res.send('<h1>¡dia miercoles!</h1><br>analisis de datos');
});
app.get('/jueves', (req, res) => {  //get forma de envio de un navegador "/" url ppal/ruta dinamica. req:lo que recive el servidor. 
// res: lo que responde el servidor / res.sen lo que responde el servidor  
    res.send('<h1>¡dia jueves!</h1><br>programacion estructurada');
});
app.get('/viernes', (req, res) => {  //get forma de envio de un navegador "/" url ppal/ruta dinamica. req:lo que recive el servidor. 
// res: lo que responde el servidor / res.sen lo que responde el servidor  
    res.send('<h1>¡dia viernes!</h1><br>programacion orientada a objetos');
});
app.get('/sabado', (req, res) => {  //get forma de envio de un navegador "/" url ppal/ruta dinamica. req:lo que recive el servidor. 
// res: lo que responde el servidor / res.sen lo que responde el servidor  
    res.send('<h1>¡dia sabado!</h1><br>base de datos mysql');
});
app.get('/domingo', (req, res) => {  //get forma de envio de un navegador "/" url ppal/ruta dinamica. req:lo que recive el servidor. 
// res: lo que responde el servidor / res.sen lo que responde el servidor  
    res.send('<h1>¡dia domingo!</h1><br>descanso');
});

app.listen(3000, () => {  //listen significa crea un servidor
  console.log('Servidor escuchando en http://localhost:3000'); //para seber si funciona o no.3000, el puerto    
});
