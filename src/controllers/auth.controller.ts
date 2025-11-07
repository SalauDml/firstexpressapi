import { Request,Response,NextFunction } from "express";
import { prisma } from "../prisma/client";
import { loginSchema,registerSchema } from "../schemas/auth.schema";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { AppError } from "..";

const JWT_SECRET = 'your-secret-key'
export const register = async (req: Request, res: Response,next:NextFunction) => {
    try{
        const {email,password,name,role} =registerSchema.parse(req.body);
    
        // Hash Password
        const hashedPassword = await bcrypt.hash(password,10)
        const user = await prisma.user.create({
            data:{
                email,
                password:hashedPassword,
                name,
                role,
            }
        });
        const {password: _ , ...userWithoutPassword} = user;
        res.json(userWithoutPassword);
    }
    catch(error){
        next(error);
    }
}

export const login =  async (req:Request, res:Response,next:NextFunction) => {

    try {
        const {email,password} = loginSchema.parse(req.body);
        const user = await prisma.user.findUnique({
            where:{email}
        });
    
        if(!user) {
           throw new AppError('Invalid Credentials', 401);
        }
        const validPassword = await bcrypt.compare(password,user.password);
    
        if (!validPassword){
           throw new AppError('Invalid Credentials', 401);
        }
    
        const token = jwt.sign(
            {userId: user.id, role:user.role},
            JWT_SECRET,
            {expiresIn:'7d'}
        );
        res.json({token, user:{id: user.id, email:user.email, role:user.role}});
    }

    catch(error){
        next(error);
    }
}