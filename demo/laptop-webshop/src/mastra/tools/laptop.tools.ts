import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import axios from 'axios';

const SearchRequestSchema = z.object({
    brand: z.string().optional().describe('The brand to search for'),
    processor: z.string().optional().describe('The processor to search for'),
    minPrice: z.number().optional().describe('The minimum laptop price to search for'),
    maxPrice: z.number().optional().describe('The maximum laptop price to search for'),
    minRam: z.number().optional().describe('The minimum amount of laptop ram to search for'),
    maxRam: z.number().optional().describe('The maximum amount of laptop ram to search for'),
    availability: z.enum(['in-stock', 'low-stock', 'out-of-stock']).optional().describe('The availability of laptops to search for'),
    sortBy: z.enum(['price', 'battery', 'ram', 'weight', 'ratings.overall']).optional().describe('The sort field to sort the response by'),
    sortOrder: z.enum(['asc', 'desc']).optional().describe('The sort order (ascending or descending)'),
    page: z.number().optional().describe('The page number'),
    limit: z.number().optional().describe('The page size'),
});

export type SearchRequest = z.infer<typeof SearchRequestSchema>;

const RatingsSchema = z.object({
    keyboard: z.number().min(0).max(5),
    overall: z.number().min(0).max(5),
    reviewCount: z.number().min(0)
});

const LaptopSchema = z.object({
    id: z.string(),
    brand: z.string(),
    model: z.string(),
    image: z.string().url(),
    price: z.number().min(0),
    originalPrice: z.number().min(0).optional(),
    battery: z.number().min(0),
    processor: z.string(),
    ram: z.number().min(0),
    storage: z.union([z.string(), z.number()]),
    weight: z.number().min(0),
    ratings: RatingsSchema,
    gpu: z.string().optional(),
    display: z.string().optional(),
    ports: z.union([
        z.array(z.union([z.string(), z.number()])),
        z.string()
    ]).optional(),
    pros: z.array(z.string()).optional(),
    cons: z.array(z.string()).optional(),
    availability: z.enum(['in-stock', 'low-stock', 'out-of-stock']).optional(),
    releaseDate: z.string().optional(),
    manufacturer: z.string().optional(),
    warranty: z.string().optional()
});

const SearchResponseSchema = z.object({
    data: z.array(LaptopSchema),
    total: z.number().min(0),
    page: z.number().min(1).optional(),
    limit: z.number().min(1).optional()
});

export type Ratings = z.infer<typeof RatingsSchema>;
export type Laptop = z.infer<typeof LaptopSchema>;
export type SearchResponse = z.infer<typeof SearchResponseSchema>;


export const searchLaptopsTool = createTool({
    id: 'search-laptops',
    description: 'Search laptops by given criteria',
    inputSchema: SearchRequestSchema,
    outputSchema: SearchResponseSchema,
    execute: async ({ context }) => {
        const url = `http://localhost:3009`
        
        try {
            const response = await axios.get<SearchResponse>(`${url}/laptops`, {
                params: context
            });
            
            // Validate the response against the schema
            const validatedData = SearchResponseSchema.parse(response.data);
            
            return validatedData;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                throw new Error(`Failed to fetch laptops: ${error.message}`);
            }
            throw error;
        }

    }
})
