import User from "../model/login.model.js";
//Registro
export const createUser = async (req, res) => {

    if (req.body) {
        for (let value in req.body) {
            if (typeof req.body[value] === "string") {
                req.body[value] = req.body[value].trim();
            };
        };
    };


    const { username, email, password } = req.body;
    try {
        //Pregunto si existe un usuario con ese nombre
        const existingUser = await User.findOne({
            where: {
                username
            }
        });
        if(existingUser){
            // return res.status(400).json({
            //     message: 'Ya existe un usuario registrado con ese nombre'
            // });
            window.alert('Ya existe un usuario con ese nombre')
        };


        const user = await User.create({
            username,
            email,
            password
        });
        res.status(201).json({
            message: 'Usuario registrado',
            user
        });
    } catch (err) {
        console.error('Error al registrar el usuario', err),
            res.status(500).json({
                message: 'Error del servidor al intentar registrar el usuario'
            });
    };
};

//Login
export const loginUser = async (req, res) => {
    console.log(req.body);
    const { username, password } = req.body;
    try {
        const user = await User.findOne({
            where: {
                username
            }
        });

        if (!user) {
            // return res.status(400).json({
            //     message: 'El username o la contraseña no son correctos'
            // });
            return window.alert('El username o la contraseña que ingresó son incorrectos')
        };

        password === user.password ? res.status(200).json({ message: 'Bienvenido',user })
            :
            res.status(400).json({ message: 'El usuario o la contraseña no son corregtos' });

    } catch (err) {
        console.error('Error al registrar el usuario', err),
            res.status(500).json({
                message: 'Error del servidor al intentar registrar el usuario'
            });
    };
}