import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
    email:{
        type : String,
        required:[true, "email is required"],
        unique:true,
        trim:true,
        lowercase:true
    },
    password:{
        type : String,
        required:[true, "password is required"],
    },
    name: {
        type: String,
        trim: true,
        default: ""
    },
    avatar: {
        type: String,
        default: ""
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    isActive: {
        type: Boolean,
        default: true
    },
    validRefreshTokens:[
        {
            type: String
        }
    ]},
    {
        timestamps: true //isse create and update k time apne aap add ho jayuenge
    }
);

export const User = mongoose.model("User", userSchema);