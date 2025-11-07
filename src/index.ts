import express, {Request, Response, NextFunction} from 'express'
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { error } from 'console';
import {z} from 'zod'
import { ZodError } from 'zod';
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes'
export const app = express();
const PORT = 3000;
export const prisma = new PrismaClient();

app.use(express.json());



export class AppError extends Error {
    statusCode : number;

    constructor (message:string, statusCode:number){
        super(message)
        this.statusCode = statusCode
    }
}


app.use('/auth',authRoutes);
app.use('/users',userRoutes);


app.use((err: Error, req:Request, res: Response, next:NextFunction) => {
    if (err instanceof AppError) {
        return res.status(500).json({error:err.message});
    }

    if (err instanceof ZodError) {
        return res.status(400).json({
            error: 'Validation Failed',
            details: err.issues.map(e => ({
                field:e.path.join('.'),
                message:e.message
            }))
        })

    }

    console.error(err)
    res.status(500).json({error: "Internal Server Error"})
})

app.listen(PORT, ()=> {
    console.log(`Server running on http://localhost:${PORT}`);
});
