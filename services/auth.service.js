import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { User } from '../models/user.model.js';
import { AuthresponseDTO } from '../dtos/auth.dtos.js';
import AppError from '../utils/customerror.js';
import { UserDao } from '../dao/user.dao.js';

export class AuthService {
    static generateTokens(userId, jti) {
        const accessToken = jwt.sign({ userId }, process.env.JWT_ACCESS_SECRET, { expiresIn: process.env.JWT_ACCESS_EXPIRY });
        const refreshToken = jwt.sign({ userId, jti }, process.env.JWT_REFRESH_SECRET, { expiresIn: process.env.JWT_REFRESH_EXPIRY });

        return { accessToken, refreshToken };
    }

    static async registerUser(email, password) {

        const existingUser = await UserDao.findByEmail(email);
        if (existingUser) {
            throw new AppError("User already exist", 409);
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await UserDao.createUser({ email, password: hashedPassword });

        return new AuthresponseDTO(newUser);
    }

    static async loginUser(email, password) {
        const user = await UserDao.findByEmail(email);
        if (!user) {
            throw new AppError("invalid email or password", 404);
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new AppError("Invalid email or password", 401);
        }

        const jti = crypto.randomUUID();
        const tokens = this.generateTokens(user.id, jti);
        user.validRefreshTokens.push(jti);
        await UserDao.saveUser(user);

        return {
            user: new AuthresponseDTO(user),
            tokens
        };
    }
static async getProfile(userId) {
    const user = await UserDao.findById(userId);
    if(!user){
        throw new AppError("User not found", 404);
        }
            
            return new AuthresponseDTO(user);
    }

static async refreshAccessToken( refreshToken) {
    if(!refreshToken){
        throw new AppError("Refresh token is required", 400);
    }
    let decoded;
    try{
        decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    }catch(error){
        throw new AppError("Invalid refresh token", 401);
    }
    const user = await UserDao.findById(decoded.userId);
    if(!user) throw new AppError("user not found", 404);

    const isvalidtoken = user.validRefreshTokens.includes(decoded.jti);
    if(!isvalidtoken){ 
        user.validRefreshTokens = []
        await UserDao.saveUser(user);
        throw new AppError("Invalid session , please log in again", 401);
    }
      user.validRefreshTokens = user.validRefreshTokens.filter(jti => jti !== decoded.jti);
      const newjti = crypto.randomUUID();
      const tokens = this.generateTokens(user.id, newjti);     
    user.validRefreshTokens.push(newjti);
    await UserDao.saveUser(user);
    return tokens;

}

static async logoutUser(userId, refreshToken) {
    const user = await UserDao.findById(userId);
    if(!user){
        throw new AppError("User not found", 404);
    }
    if(refreshToken){
        const decoded = jwt.decode(refreshToken);
        if(decoded && decoded.jti){
            user.validRefreshTokens = user.validRefreshTokens.filter(jti => jti !== decoded.jti);
            await UserDao.saveUser(user);
        }
    }
    return true;
    }
    
}
