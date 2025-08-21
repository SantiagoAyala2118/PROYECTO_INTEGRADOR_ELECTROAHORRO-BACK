import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const User = sequelize.define('User', {
    username: {
        type: DataTypes.STRING(),
        allowNull: false,
        unique: true,
        validate: {
            //Que el usuario no nos de algo vacío
            len: [3, 100],
        }
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate:{
            //@gmail.com
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING(),
        allowNull: false,
        validate: {
            is:/^(?!.*\s)(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/  //regex
        }
    }
});

export default User;