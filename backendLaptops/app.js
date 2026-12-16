const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para parsear JSON en el body
app.use(express.json());

//POST
app.post('/laptops', (req, res) => {
  const laptop = req.body;
  console.log('Body recibido en POST:', laptop);

  // Agregamos un id fijo 
  req.body.id = 100;
  res.send(req.body);
});

//GET ONE
app.get('/laptops/:id', (req, res) => {
  const id = req.params.id;

  const laptop = {
    id: id,
    marca: 'Dell',
    procesador: 'Intel core i7',
    memoria: '16 GB',
    disco: '512 GB'
  };

  res.send(laptop);
});


//GET ALL 
app.get('/laptops', (req, res) => {
  const laptops = [
    { id: 1, marca: 'Lenovo', procesador: 'Intel core i5', memoria: '16 GB', disco: '1 TB' },
    { id: 2, marca: 'Dell', procesador: 'Intel core i7', memoria: '8 GB', disco: '512 GB' },
    { id: 3, marca: 'HP', procesador: 'AMD Ryzen 5', memoria: '12 GB', disco: '256 GB' },
    { id: 4, marca: 'Asus', procesador: 'Intel core i3', memoria: '8 GB', disco: '1 TB' },
    { id: 5, marca: 'Acer', procesador: 'AMD Ryzen 7', memoria: '16 GB', disco: '512 GB' }
  ];

  res.send(laptops);
});

//PUT
app.put('/laptops/:id', (req, res) => {
  const id = req.params.id;
  console.log('ID recibido en PUT:', id);

  const laptopActualizada = req.body;
  res.json(laptopActualizada);
});

//DELETE
app.delete('/laptops/:id', (req, res) => {
  const id = req.params.id;
  console.log('ID recibido en DELETE:', id);

  res.status(200).send();
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});