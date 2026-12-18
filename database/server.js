const app =require('./src/app');
const dbConnect = require('./db/db');
const noteModel=require('./models/note.model');

dbConnect();



app.listen(3000,()=>{
    console.log('server is running on port 3000');
})