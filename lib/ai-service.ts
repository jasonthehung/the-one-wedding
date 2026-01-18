export interface TryOnRequest {
    dressId: string;
    userImageUrl: string;
}

export interface TryOnResponse {
    resultImageUrl: string;
    processingTime: number;
}

/**
 * Stub function to simulate calling the AI Backend.
 * In production, this would `fetch` your Python/GPU API.
 */
export async function generateTryOn(req: TryOnRequest): Promise<TryOnResponse> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    console.log(`[AI Stub] Generating try-on for dress ${req.dressId} with user image`);

    // Return a mock successful response
    // In a real app, this returns the URL from S3/Cloudflare
    return {
        resultImageUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1000&auto=format&fit=crop", // Placeholder result
        processingTime: 2.8
    };
}
