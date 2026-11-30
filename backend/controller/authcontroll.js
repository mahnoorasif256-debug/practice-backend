import User from '../model/user.js';
import emailsender from '../utility/email.js';
import _token from '../utility/util.js'
import jwt from 'jsonwebtoken';

// //////////////// sigup user ///////////////


 export const signup = async (req  , res) =>{

try {
    
let {email , password} = req.body;

if(!email || !password){
 return   res.status(400).json({sucess: false , message: 'input fileds are required!'})
}


const isExist = await User.findOne({email})
if(isExist){
 return res.status(200).json({sucess: false , message: 'user already exists!'})
}


///// create user /////


let user = await User.create(req.body);
let token  = _token(user , '1h');


let userwithoutpassw = user.toObject()
delete  userwithoutpassw.password;

res.status(200).json({sucess: true , token, userwithoutpassw , message: 'user created sucessfully!'})

} catch (error) {
    console.log("ASLI ERROR:", error.message); 
    res.status(500).json({ sucess: false, error: error.message, message: 'signup fail!' });
}
}


// //////////////// Login user ///////////////

 export const login = async (req  , res) =>{

try {
    
let {email , password} = req.body;

if(!email || !password){
  return  res.status(400).json({sucess: false , message: 'input fileds are required!'})
}


const loginuser = await User.findOne({email})
if(!loginuser || !(await loginuser.comparepassw(password) )){
 return res.status(401).json({sucess: false , message: 'invalid credentails!'})
}


///// user login //////


let userwithoutpassw = loginuser.toObject()
delete  userwithoutpassw.password;


let token  = _token(loginuser , '1h');


 return res.status(200).json({sucess: true , token, userwithoutpassw , message: 'user login sucessfully!'})

} catch (error) {
    console.log("ASLI ERROR:", error.message); 
    res.status(500).json({ sucess: false, error: error.message, message: 'signin fail!' });
}
}



////////////////  Forget Password //////////////


 export const Forgetpass = async (req , res) =>{

try {
    
const {email} = req.body;

const user = await User.findOne({email})

if(!user){
 return res.status(404).json({sucess: false , message: 'user not found!'})
}

///////////////// generate token ///////

const token = _token({ _id: user._id }, '1h');


const baseUrl = process.env.FRONTEND_URL.replace(/\/+$/, ""); 
const redirecturl  = `${baseUrl}/reset-password/${token}`;




await emailsender({
to: user.email,
subject: "Reset Password",
html: `<div style="width: 80%; margin: 0 auto; text-align: center;">
<h1>Reset Password</h1>
<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa dolores sed accusantium impedit esse quasi at tempore cumque labore dolore.</p>

<a href="${redirecturl}" target="_blank">Reset Password</a>
</div>
`

})

res.status(200).json({sucess: true , message: 'reset password link sent sucessfully!'});


} catch (error) {
    console.log("real error", error.message);
res.status(500).json({ sucess: false, error: error.message, message: 'forget password fail!' })
}

}



////////////////////////  Resest password ////////////////




 export const Resestpass = async (req , res) =>{

try {
    
const {password , token} = req.body;

const decoded =  jwt.verify(token ,process.env.JWT_SECRET);

const user = await User.findById(decoded.id)

if(!user){
 return res.status(404).json({sucess: false , message: 'user not found!'})
}


user.password = password;
await user.save();

res.status(200).json({sucess: true , message: 'password  updated sucessfully!'});


} catch (error) {
    console.log("real error", error.message);
res.status(500).json({ sucess: false, error: error.message, message: 'reset password fail!' })
}

}


// /////////// user profile //////////////


export const userProfile = async (req,res)=>{
res.status(200).json({user:req.user})
}