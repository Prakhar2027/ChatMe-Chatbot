import mongoose from "mongoose";

// Define the schema for bot messages
const botSchema = new mongoose.Schema({
    
    text:{ type:String,
        required:true
    },

    timestamp:{ type:Date,
        default:Date.now
    }
})

// Create the model for user messages
const bot=mongoose.model('Bot',botSchema)
export default bot;