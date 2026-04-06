const express = require("express");
require("./config")
const User = require("./userdata")
const cors = require('cors')
const app = express();
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const Order = require('./order')

const JWT_SECRET = "mysecretkey";

const PORT = 2001;
app.use(express.json())
app.use(cors())


const verifyToken = (req,res,next)=>{

    const token = req.headers.authorization;

    if(!token){
        return res.status(401).json({
            message:"No Token Provided "
        })
    }

    try{
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch(error){
        return res.status(401).json({
            message:"invalid token"
        });
    }
}

app.post("/userdata", async (req, res) => {
    try {

        const{email}=req.body

        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const userdata = new User()
        userdata.name = req.body.name
        userdata.email = req.body.email.toLowerCase();
        userdata.password = hashedPassword;

        const existinguser = await User.findOne({email});
        if(existinguser){

            return res.status(400).json({
                message:"Email already registered"
            })
        }



        const saveddata = await userdata.save()
        console.log(saveddata)
        res.status(201).json({ message: 'data created' })

    }
    catch (error) {
        console.log("error", error)

        res.status(500).json({
            message: error.message
        });
    }
})


app.post("/login", async (req, res) => {

    try {
        const { email, password } = req.body;

        const clientlogin = await User.findOne({ email });

        if (!clientlogin) {
            return res.status(400).json({
                message: "user not found"
            })
        }


        const ismatchpassword = await bcrypt.compare(password, clientlogin.password)

        if (!ismatchpassword) {
            return res.status(400).json({
                message: " password invalid"
            })
        }

        const token = jwt.sign({
            id: clientlogin._id,
            email: clientlogin.email
        },
        JWT_SECRET,
        {expiresIn:"1h"}
    );

        res.status(200).json({
            message: " login successfull",
            token: token
        })
    }

    catch (error) {
        res.status(500).json({
        message:"login server error"
    })
}

})

app.post('/fakepayment',async(req,res)=>{
    try{
    const {userid,products,totalamount} =req.body
        setTimeout(async() => {
             const neworders = new Order({
            userid,
            products,
            totalamount,
            paymentstatus:'success'
        })
        await neworders.save()
        res.json({
            success:true,
            message:'payment successfull'
        })
        },2000);
        

       
    }catch(err){
        res.status(500).json({message:'payment failed'})
    }
})


app.listen(PORT, () => {
    console.log(`running on ${PORT}`);
})
