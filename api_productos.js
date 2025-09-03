import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(cors());  //Permite recibir peticiones / para formularios 
app.use(express.json()); //Permite recibir objetos JSON

mongoose.connect(process.env.MONGO_URL) //Conectarse a la base de datos que la URL esta en el archivo .env
    .then(() => console.log('Conectado a MongoDB ATLAS')) //then -> Si no hay error muestra la info
    .catch((err) => console.error("error concetango a MongoDB:", err)); //catch -> Si hay error muestra el error

//definir esquema
const productosSchema = new mongoose.Schema({
    nombre_del_producto: { type: String, required: true },
    precio: { type: Number, required: true },
    municipio: { type: String, required: true },
    nombre_del_contacto: { type: String, required: true },
    celular: { type: Number, required: true }
});

// Create the model
const Producto = mongoose.model('productos', productosSchema);

//consultar todos los documentos
app.get("/api/ofertas/", async (req, res) => {
    const productos = await Producto.find();
    res.json(productos)
});
//consultar un elemento x id
app.get("/api/ofertas/:id", async (req, res) => {
    const productos = await Producto.findById(req.params.id).lean();
    res.json(productos)
});

app.post("/api/ofertas/", async(req, res) => {
    const productoNuevo = new Producto(req.body);
    console.log(req.body)
    await productoNuevo.save();
    res.status(201).json(productoNuevo);
});

app.put("/api/ofertas/:id", async (req, res) => { 
    const productoModificado = await Producto.findByIdAndUpdate(req.params.id ,req.body, {new: true}); //se hacce la modificacion / modifica el re.body y devuelve el true
    res.status(202).json(productoModificado);
});


app.delete("/api/ofertas/:id", async (req, res) => {
    await Producto.findByIdAndDelete(req.params.id);
    res.sendStatus(204);
})

app.listen(process.env.PORT, () => { 
    console.log(`Servidor escuchando en el puerto http://localhost:${process.env.PORT}`); //traer el puerto del archivo .env
})


// const productos = [
//   {
//     nombre_del_producto: "Silla de oficina ergonómica",
//     precio: 250000,
//     municipio: "Bogotá",
//     nombre_del_contacto: "Ana Morales",
//     celular: "3001234567",
//   },
//   {
//     nombre_del_producto: "Mesa de centro de madera",
//     precio: 450000,
//     municipio: "Medellín",
//     nombre_del_contacto: "Carlos Gómez",
//     celular: "3109876543",
//   },
//   {
//     nombre_del_producto: "Lámpara de pie moderna",
//     precio: 180000,
//     municipio: "Cali",
//     nombre_del_contacto: "Sofía Vargas",
//     celular: "3202345678",
//   },
//   {
//     nombre_del_producto: "Sofá modular de 3 puestos",
//     precio: 1500000,
//     municipio: "Barranquilla",
//     nombre_del_contacto: "Diego Pérez",
//     celular: "3158765432",
//   },
// ];

