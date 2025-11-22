import { Global, Injectable } from "@nestjs/common";

import { join } from "path";
import fs from 'fs';
import { Database } from "./database";

@Injectable()
export class DatabaseService {
    private readonly dbPath: string;

    constructor() {
        this.dbPath = join(process.cwd(), 'db.json');
    }

    async read(): Promise<Database> {
        try {
            const data = await fs.readFileSync(this.dbPath, { encoding: 'utf8'});
            return JSON.parse(data);
        } catch (error) {
            // If file doesn't exist, create it with initial structure
            if (error.code === 'ENOENT') {
                const initialData: Database = { laptops: [] };
                await this.write(initialData);
                return initialData;
            }
            throw error;
        }
    }

    async write(data: Database): Promise<void> {
        await fs.writeFileSync(this.dbPath, JSON.stringify(data, null, 2), 'utf-8');
    }
}