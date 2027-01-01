const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');


const userSchema = new mongoose.Schema({
    name:{
        required:true,
        type:String,
    },
    email:{
        type:String,
        required:true,
        match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            "Please enter a valid email"
        ],
        trim:true,
        unique:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
        minlength:[4,'require length 4'],
        select:false
    },
},
    {timestamps:true}
)


userSchema.pre("save", async function(){
    if(!this.isModified('password')){
        return;
    }else{
        const hash = await bcrypt.hash(this.password,10);
        this.password = hash;
    }
})

userSchema.methods.comparePassword =  async function(password){
    return await bcrypt.compare(password,this.password)
}

const userModel = mongoose.model("User",userSchema);

module.exports = userModel;