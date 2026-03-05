const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Demo admin login
app.post("/api/login", (req,res)=>{
    const {email,password} = req.body;

    if(email==="admin@shezzypay.com" && password==="admin123"){
        return res.json({success:true, role:"admin"});
    }

    res.status(401).json({success:false});
});

// Wallet funding placeholder (Flutterwave)
app.post("/api/fund-wallet",(req,res)=>{
    res.json({
        message:"Integrate Flutterwave payment here"
    });
});

// Virtual account placeholder (Monnify)
app.post("/api/create-virtual-account",(req,res)=>{
    res.json({
        message:"Integrate Monnify virtual account here"
    });
});

// KYC placeholder
app.post("/api/kyc",(req,res)=>{
    res.json({
        message:"KYC verification endpoint"
    });
});

app.get("/",(req,res)=>{
    res.send("ShezzyPay API running");
});

app.listen(5000,()=>{
    console.log("Server running on port 5000");
});