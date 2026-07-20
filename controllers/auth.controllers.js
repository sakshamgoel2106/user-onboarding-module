import { AuthrequestDTO } from "../dtos/auth.dtos.js";
import { AuthService } from "../services/auth.service.js";
import AppError from "../utils/customerror.js";

export class Authcontroller {
    static async register(req, res, next) {
        try {
            const authRequestDTO = new AuthrequestDTO(req.body);
            authRequestDTO.validate();

            const registeredUser = await AuthService.registerUser(authRequestDTO.email, authRequestDTO.password);

            return res.status(201).json({
                success: true,
                message: "User registered successfully",
                user: registeredUser
            });
        } catch (error) {
            next(new AppError(error.message, error.statusCode || 400));
        }
    }

    static async login(req, res, next) {
        try {
            const authRequestDTO = new AuthrequestDTO(req.body);
            authRequestDTO.validate();

            const loginResult = await AuthService.loginUser(
                authRequestDTO.email,
                authRequestDTO.password
            );

            return res.status(200).json({
                success: true,
                message: "Login successful!",
                data: loginResult
            });
        } catch (error) {
            next(new AppError(error.message, error.statusCode || 400));
        }
    }

    static async getprofile(req, res, next) {
        try {
            const userId = req.user.userId;
            const profile = await AuthService.getProfile(userId);
            return res.status(200).json({
                success: true,
                message: "Profile fetched successfully",
                data: profile
            });
        } catch (error) {
            next(new AppError(error.message, error.statusCode || 400));
        }
    }

    static async refreshToken(req, res, next) {
        try {
            const { refreshToken } = req.body || {};

            if(!refreshToken){
                throw new AppError("Refresh token is required", 400);
            }
            const newTokens = await AuthService.refreshAccessToken(refreshToken);
            return res.status(200).json({
                success: true,
                message: "Token refreshed successfully",
                data: newTokens
            });
        } catch (error) {
            next(new AppError(error.message, error.statusCode || 400));
        }
    }

    static async logout(req, res, next) {
        try {
            const { refreshToken } = req.body || {};
            
            if (!refreshToken) {
                return res.status(400).json({
                    success: false,
                    message: "Refresh token is required in request body"
                });
            }
            await AuthService.logoutUser(req.user.userId, refreshToken);
            
            return res.status(200).json({
                success: true,
                message: "Logged out successfully"
            });
        } catch (error) {
            next(new AppError(error.message, error.statusCode || 400));
        }
    }
}