const validTypes = ["Plante","Poison", "Feu","Eau","Insecte","Vol","Normal","Electrik","Fée","Vol"];

module.exports=(sequelize, DataTypes) => { 
    return sequelize.define('Pokemon', {
        id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        },

          name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: { msg: `Le nom est deja prit ( contrainte de la bdd dans pokemonjs)`},
            validate: {
                notEmpty: {msg: "Le nom ne doit pas être vide"},
                    notNull: {msg : "Le nom est une propriétée requise"},
                    len: {
                        args: [1,25],
                            msg: `Le nom doit étre écrit avec entre 1 et 25 caractère`
                        },
                    is: {
                        args: /^[A-Za-zÀ-ÖØ-öø-ÿ0-9 -]+$/i,
                        msg: `Le nom doit être ecrit avec seulement des lettres, pas de chiffre pas de tirets etc ( regarder lexpression regulire)`
                    }
                }
            }
        ,
        hp: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                isInt: {msg: `utilisez uniquement des nombres ENTIERs pour les points de vie`},
                notNull: {msg: `les points de vie sont une propriété requise`},
                min:{
                    args:[0],
                    msg:"les pv doivent être supérieur à zero",
                },
                max:{
                    args:[100],
                    msg: `Les points de vie doivent ineferieur à 26`
                }
            }
        },
        cp: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                isInt: {msg:"utlilisez des chiffre pour le cp"},
                notNull: {msg:" le nombre de cp ne doit pas être null"}
            },
            min:{
                args:[0],
            msg:`Les cp doivent être supérieur ou égal à 0`},
            max:{
                args:[99],
                msg:`Les point de degats ( cp ) ne doivent pas faire plus de 99`
            }
        },
        picture: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                isUrl:{msg:`Utilisez un url valide pour l'image`},
                notNull: {msg: `l' image ne doitt pas être null`}
            }
        },
// debut modification page 36-37 chapitre validation métier
            types_string: {
                type: DataTypes.STRING,
                allowNull: false,
            },

        types: {
            type: DataTypes.VIRTUAL,
            allowNull: false,
            
           get() {
            if (this.getDataValue('types_string') !== undefined){
                return this.getDataValue('types_string').split(',')
            };
            return this.getDataValue('types')
           },

           set(types){
            if (Array.isArray(types)){
                this.setDataValue('types_string', types.join())
            }
            this.setDataValue('types',types)
           },
            validate:{
                notNull:{msg: 'blabla validate'},
                isTypesValid(value){
                    if(!value){
                        throw new Error(`Un pokemon doit avoir au moin un type`);
                    }
                    if (!Array.isArray(value)){
                        throw new Error(`Un type de pokemon doit etre dans le tableau`)
                    }
                    if(value.length > 3){
                        throw new Error(`Un pokemon ne doit pas avoir plus de 3 types`)
                    }


                    value.forEach(type => {
                        if(!validTypes.includes(type)) {
                            throw new Error(`Le pokemon doit être d'un type répertoriée dans le tableau`)
                        }
                    })
                }
            }
        }
    },
    {
        timestamps: true,
        createdAt: 'created',
        updatedAt: false
    });
}