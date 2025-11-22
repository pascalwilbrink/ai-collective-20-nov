import { Injectable, NotFoundException } from "@nestjs/common";
import { Laptop } from "./laptop";
import { DatabaseService } from "../db.service";
import { QueryLaptopsDto } from "./laptop.search-request";

@Injectable()
export class LaptopsService {
    constructor(private readonly databaseService: DatabaseService) {}

    async search(queryParams?: QueryLaptopsDto): Promise<{ data: Laptop[]; total: number; page?: number; limit?: number }> {
        const db = await this.databaseService.read();
        let laptops = [...db.laptops];

        // Apply filters
        if (queryParams) {
            if (queryParams.brand) {
                laptops = laptops.filter(l => 
                    l.brand.toLowerCase().includes(queryParams.brand!.toLowerCase())
                );
            }

            if (queryParams.processor) {
                laptops = laptops.filter(l => 
                    l.processor.toLowerCase().includes(queryParams.processor!.toLowerCase())
                );
            }

            if (queryParams.minPrice !== undefined) {
                laptops = laptops.filter(l => l.price >= queryParams.minPrice!);
            }

            if (queryParams.maxPrice !== undefined) {
                laptops = laptops.filter(l => l.price <= queryParams.maxPrice!);
            }

            if (queryParams.minRam !== undefined) {
                laptops = laptops.filter(l => l.ram >= queryParams.minRam!);
            }

            if (queryParams.maxRam !== undefined) {
                laptops = laptops.filter(l => l.ram <= queryParams.maxRam!);
            }

            if (queryParams.availability) {
                laptops = laptops.filter(l => l.availability === queryParams.availability);
            }

            if (queryParams.search) {
                const searchLower = queryParams.search.toLowerCase();
                laptops = laptops.filter(l => 
                    l.brand.toLowerCase().includes(searchLower) ||
                    l.model.toLowerCase().includes(searchLower) ||
                    l.processor.toLowerCase().includes(searchLower)
                );
            }

            // Apply sorting
            if (queryParams.sortBy) {
                laptops.sort((a, b) => {
                    let aValue: any;
                    let bValue: any;

                    // Handle nested properties like 'ratings.overall'
                    if (queryParams.sortBy!.includes('.')) {
                        const keys = queryParams.sortBy!.split('.');
                        aValue = keys.reduce((obj: any, key: string) => obj?.[key], a as any);
                        bValue = keys.reduce((obj: any, key: string) => obj?.[key], b as any);
                    } else {
                        aValue = (a as any)[queryParams.sortBy!];
                        bValue = (b as any)[queryParams.sortBy!];
                    }

                    // Handle null/undefined values
                    if (aValue == null && bValue == null) return 0;
                    if (aValue == null) return 1;
                    if (bValue == null) return -1;

                    if (aValue < bValue) return queryParams.sortOrder === 'desc' ? 1 : -1;
                    if (aValue > bValue) return queryParams.sortOrder === 'desc' ? -1 : 1;
                    return 0;
                });
            }
        }

        const total = laptops.length;

        // Apply pagination
        if (queryParams?.page && queryParams?.limit) {
            const startIndex = (queryParams.page - 1) * queryParams.limit;
            const endIndex = startIndex + queryParams.limit;
            laptops = laptops.slice(startIndex, endIndex);

            return {
                data: laptops,
                total,
                page: queryParams.page,
                limit: queryParams.limit,
            };
        }

        return { data: laptops, total };
    }
    
    async findOne(id: string): Promise<Laptop> {
        const db = await this.databaseService.read();
        const laptop = db.laptops.find(l => l.id === id);
        
        if (!laptop) {
            throw new NotFoundException(`Laptop with ID ${id} not found`);
        }
        
        return laptop;
    }


}