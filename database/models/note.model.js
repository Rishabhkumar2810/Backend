const  mongoose =require('mongoose');

const noteSchema = new mongoose.Schema({

        type:String,
        description:String,
    })
const noteModel= mongoose.model('note',noteSchema);
module.exports=noteModel;