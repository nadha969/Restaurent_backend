const user = require('../Models/usermodels')
const jwt=require('jsonwebtoken')

// customer registration
exports.registerController = async (req, res) => {

    const { name, email, password} = req.body

    try {
        const existingUser = await user.findOne({ email })
        if (existingUser) {
            res.status(406).json("user already exist")
        }

       else{
         const newUser = new user({ name, email, password })
        await newUser.save()
        res.status(200).json(newUser)
       }
    }
    catch (err) {
        res.status(401).json(err)
    }
}

// customer login
exports.loginController=async(req,res)=>{
    console.log("inside login controller");

    const {email,password}=req.body

    try{
        const existinguser=await user.findOne({email,password})
        if(existinguser){

            //generate token
            const token=jwt.sign({userId:existinguser._id},process.env.JWT_PASSWORD)
           
            res.status(200).json({user:existinguser,token})
        }
        else{
            res.status(404).json("invalid Email/Password")
        }

    }
    catch(err){
        res.status(401).json(err)
    }
    
}

