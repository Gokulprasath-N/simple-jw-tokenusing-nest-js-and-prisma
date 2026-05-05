import { AuthService } from './auth.service';
import * as express from 'express';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    signup(dto: any): Promise<{
        id: string;
        email: string;
        password: string;
        refreshToken: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    login(dto: any, res: express.Response): Promise<{
        accessToken: string;
    }>;
    logout(req: express.Request, res: express.Response): Promise<{
        message: string;
    }>;
    refresh(req: express.Request, res: express.Response): Promise<{
        accessToken: string;
    }>;
}
