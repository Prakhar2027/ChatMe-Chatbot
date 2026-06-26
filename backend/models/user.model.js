import mongoose from "mongoose";

// Define the schema for user messages
const userSchema = new mongoose.Schema({
    sender:{ type:String,
        required:true,
        enum:["user"]
    },

    text:{ type:String,
        required:true
    },

    timestamp:{ type:Date,
        default:Date.now
    }
})

// Create the model for user messages
const user=mongoose.model('User',userSchema)
export default user;