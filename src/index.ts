import express, {Request, Response} from 'express'
import { PrismaClient } from '@prisma/client';
const app = express();
const PORT = 3000;
const prisma = new PrismaClient();

app.use(express.json());

app.get('/', (req:Request, res:Response) => {
    res.json({message: "Hello it's dml's first express api"});
});

app.listen(PORT, ()=> {
    console.log(`Server running on http://localhost:${PORT}`);
});

app.post('/users',async (req:Request, res:Response) => {
    // console.log(req); 
    const {email, name} = req.body;
    const user = await prisma.user.create({
        data: {email, name}
    });
    res.json(user);
});

app.get('/users', async (req:Request, res:Response) => {
    const users = await prisma.user.findMany();
    res.json(users);
})