import { NotesService } from './notes.service';
export declare class NotesController {
    private readonly notesService;
    constructor(notesService: NotesService);
    create(req: any, data: {
        title: string;
        content: string;
    }): Promise<any>;
    findAll(req: any): Promise<any>;
}
