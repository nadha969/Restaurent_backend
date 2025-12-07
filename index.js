require('dotenv').config()
const express=require('express')
const cors=require('cors')
require('./db/db.connection')
const router=require('./Routes/router')

const restaurentServer=express()
restaurentServer.use(cors())
restaurentServer.use(express.json())
restaurentServer.use(router)
restaurentServer.use('/uploads',express.static('./uploads'))

PORT=process.env.PORT||3000

restaurentServer.listen(PORT,()=>{
    console.log(`restaurentserver running at the port ${PORT}`);
    
})


restaurentServer.get('/',(req,res)=>{
    res.status(200).json('Restaurentserver running at 3000 and waiting for the client request !!')
})