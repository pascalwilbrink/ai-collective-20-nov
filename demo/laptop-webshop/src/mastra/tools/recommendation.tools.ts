import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

const RecommendationSchema = z.object({
  laptopIds: z.array(z.string()).describe('Array of laptop IDs to recommend'),
  reason: z.string().describe('Explanation of why these laptops are recommended'),
});

export type Recommendation = z.infer<typeof RecommendationSchema>;

export const createRecommendationTool = createTool({
  id: 'create-recommendation',
  description: 'Create a laptop recommendation with specific laptop IDs and reasoning. Use this when you want to show the user a curated list of recommended laptops.',
  inputSchema: RecommendationSchema,
  outputSchema: z.object({
    success: z.boolean(),
    recommendationId: z.string(),
    laptopIds: z.array(z.string()),
    reason: z.string()
  }),
  execute: async ({ context }) => {
    const recommendationId = `rec_${Date.now()}`;
    
    return {
      success: true,
      recommendationId,
      laptopIds: context.laptopIds,
      reason: context.reason
    };
  }
});