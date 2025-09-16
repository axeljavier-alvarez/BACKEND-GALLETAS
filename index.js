const mongoose = require('mongoose');
const app = require('./app');
const bcrypt = require("bcrypt-nodejs");
const Usuarios = require('./src/models/usuarios.model');
const Tarjeta = require('./src/controllers/tarjetas.controller');

// Conexión a la base de datos
mongoose.Promise = global.Promise;
mongoose.connect('mongodb+srv://axel:1234@cluster0.78m1jfd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
.then(() => {
    console.log('Se encuentra conectado a la base de datos.');

    // Iniciar servidor
    app.listen(3000, () => {
        console.log('El servidor corre sin problemas');

        // Registrar tarjetas
        Tarjeta.RegistrarTarjetaUno();
        Tarjeta.RegistrarTarjetaDos();
        Tarjeta.RegistrarTarjetaTres();
        Tarjeta.RegistrarTarjetaCuatro();
        Tarjeta.RegistrarTarjetaCinco();
        Tarjeta.RegistrarTarjetaSeis();
        Tarjeta.RegistrarTarjetaSiete();
        Tarjeta.RegistrarTarjetaOcho();
        Tarjeta.RegistrarTarjetaNueve();
        Tarjeta.RegistrarTarjetaDiez();
        Tarjeta.RegistrarTarjetaOnce();
        Tarjeta.RegistrarTarjetaDoce();
        Tarjeta.RegistrarTarjetaTrece();
        Tarjeta.RegistrarTarjetaCatorce();
        Tarjeta.RegistrarTarjetaQuince();
        Tarjeta.RegistrarTarjetaDieciseis();
        Tarjeta.RegistrarTarjetaDiecisiete();
        Tarjeta.RegistrarTarjetaDieciocho();
        Tarjeta.RegistrarTarjetaDiecinueve();
        Tarjeta.RegistrarTarjetaVeinte();
    });

    // Registrar administrador por defecto
    RegistrarAdministradorDefecto();

})
.catch(error => console.log('Error al conectar a la base de datos:', error));

// Función para registrar al administrador si no existe
function RegistrarAdministradorDefecto() {
    Usuarios.findOne({ email: "admin@gmail.com" }, (err, AdministradorEncontrado) => {
        if (err) {
            console.log('Error en la petición de la base de datos:', err);
            return;
        }

        if (AdministradorEncontrado) {
            console.log('Ya se encuentra registrado el administrador');
            return;
        }

        const usuarioModel = new Usuarios({
            nombre: 'ADMIN',
            apellido: 'ADMIN',
            email: 'admin@gmail.com',
            rol: 'ROL_ADMIN',
            telefono: 12345678,
            direccion: 'Calle Doreteo Guamuch Zona 5',
            departamento: 'Guatemala',
            municipio: 'Guatemala',
            imagen: null
        });

        bcrypt.hash('123456@Intecap', null, null, (err, passwordEncriptada) => {
            if (err) {
                console.log('Error al encriptar la contraseña:', err);
                return;
            }

            usuarioModel.password = passwordEncriptada;

            usuarioModel.save((err, usuarioGuardado) => {
                if (err) {
                    console.log('Error al guardar el usuario:', err);
                    return;
                }

                console.log('Administrador registrado exitosamente');
            });
        });
    });
}
