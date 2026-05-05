import { PrismaService } from '../prisma/prisma.service';
export declare class NotesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, data: {
        title: string;
        content: string;
    }): Promise<any>;
    findAll(userId: string): Promise<any>;
}
