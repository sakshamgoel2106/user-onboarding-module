import { User } from "../models/user.model.js";

export class UserDao {
    static async findByEmail(email) {
        return await User.findOne({ email });
    }


static  async createUser(userData) {
        return await User.create(userData);
    }

static async saveUser(userDocument){
    return await userDocument.save();
}

static async findById(userId){
    return await User.findById(userId);
}
}
