const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://Grupo-16:grupo16@cursadanodejs.ls9ii.mongodb.net/Node-js').then(() => console.log('Conexion exitosa en Mongoose')).catch(error=> console.log('Error al conectar',error));

const superheroSchema = new mongoose.Schema(
    {
            nombreSuperHeroe: {type:String, required:true},
            nombreReal: {type:String, required:true},
            edad:{type:Number,min:0},
            PlanetaOrigen:{type:String,default:'Desconocido'},
            debilidad:String,
            poderes:[String],
            aliados:[String],
            enemigos:[String],
            createdAt:{type:Date,default:Date.now},
            creador:String,


    }, {collection:'Grupo-16'}
);

const SuperHero = mongoose.model('SuperHero', superheroSchema);

async function insertSuperHero(){
    const hero= new SuperHero(
        {
            nombreSuperHeroe: 'Camavinga',
            nombreReal: 'Caravinga',
            edad:27,
            PlanetaOrigen:'Angola',
            debilidad:'Messi',
            poderes:'Negreira',
            aliados:'Mbappe',
            enemigos:'La novia de Mbappe',
            creador:'Pablo'
        }
    );
    await hero.save();
    console.log('Superheroe insertado',hero);

}

insertSuperHero();

async function updateSuperHero (nombreSuperHeroe){

    const result= await SuperHero.updateOne(
        {nombreSuperHeroe:nombreSuperHeroe},
        {$set: {edad:99}}
    );
    console.log('REsultado de la actualizacion:',result);
}
updateSuperHero('Spiderman');

async function deleteSuperHero(nombreSuperHeroe){
    const result = await SuperHero.deleteOne({nombreSuperHeroe:nombreSuperHeroe});
    console.log('superheroe eliminado:',result);
}

deleteSuperHero('Spiderman');

async function findSuperHeroes(){
    const heroes = await SuperHero.find({PlanetaOrigen:'Tierra'});
    console.log('superheroes encontrados:',heroes);
}

findSuperHeroes();