const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Importar rutas
const productRouter = require('./routes/products.routes');
const usuariosRouter = require('./routes/users.routes');
const ventasRouter = require('./routes/sales.routes');
const authRouter = require('./routes/auth.routes');

app.use(cors());
app.use(express.json());

// Usar prefijos específicos para cada conjunto de rutas
app.use('/api/auth', authRouter);
app.use('/api/products', productRouter);
app.use('/api/users', usuariosRouter);
app.use('/api/sales', ventasRouter);


app.listen(port, () => {
    console.log(`servidor corriendo en localhost:${port}`);
});
