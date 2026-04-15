import mongoose from "mongoose";
import bcrypt from 'bcrypt';

const Schema = mongoose.Schema;

// 1. DEFINE THE SCHEMA FIRST
const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        default: "user",
        enum: ["user", "admin"],
    },
    name: { type: String, default: "" },
    phone: { type: String, default: "" },
    hostel: { type: String, default: "" },
    university: { type: String, default: "" },
    alternateEmail: { type: String, default: "" },
    avatar: { type: String, default: "" }
}, {
    // This is the correct way to hide the password in JSON responses
    toJSON: {
        transform(doc, ret) {
            delete ret.password;
        }
    }
});

// 2. ADD MIDDLEWARE (hashing password before save)
userSchema.pre("save", async function () {
    try {
        if (this.isModified("password")) { // Better than this.isNew
            const salt = await bcrypt.genSalt(10);
            const hashed = await bcrypt.hash(this.password, salt);
            this.password = hashed;
        }
       
    } catch (e) {
      throw new Error(e);
    }
});

// 3. ADD METHODS (isValidPass)
userSchema.methods.isValidPass = async function (pass) {
    return await bcrypt.compare(pass, this.password);
};

// 4. CREATE AND EXPORT THE MODEL
// Check carefully: it must be 'userSchema' (lowercase 'u')
const User = mongoose.model("user", userSchema);

export default User;