import mongoose from "mongoose";
import bcrypt from "bcryptjs";


// ///////////// userSchema ///////////////

const userSchema = mongoose.Schema({

name: String,
email: {
    type: String,
    required: true,
      minlength: 8,
      unique: true,
},
  password: {
        type: String,
        required: true,
        minlength: 8
    },
contact: String,
role:{
  type: String,
enem:['admin' , 'user'],
    default: 'user'
},
status:{
   type: String, 
enem:['block' , 'active'],
 default: 'active',
}

},{timestamps: true})


//////////////// password hash /////////////////



userSchema.pre('save', async function (next) {
  if(!this.isModified('password')){
    return  next()
    }
    this.password = await bcrypt.hash(this.password , 12 )
    
});


// ////////////  password compare  /////////////////

userSchema.methods.comparepassw = function(enterdpassword){
return bcrypt.compare(enterdpassword , this.password )
}


let user = mongoose.model('User', userSchema);


export default user;