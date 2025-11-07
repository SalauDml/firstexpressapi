import { Request,Response } from "express"
import { prisma } from "../prisma/client"
export const getUsers = async (req:Request, res:Response) => {
    try{
        const users = prisma.user.findMany();
        res.status(200).json(users)
    } 
    catch(error){
        res.status(500).json({error:error})
        console.error(error)
    }
    }