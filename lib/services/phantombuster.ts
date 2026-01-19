import axios from 'axios';
import { config } from '../config';

/**
 * PhantomBuster service for crawling social media data
 */

interface PhantomBusterParams {
    agentId: string;
    argument: any;
}

/**
 * Launch a PhantomBuster agent
 */
export async function launchAgent(params: PhantomBusterParams): Promise<string> {
    try {
        const response = await axios.post(
            'https://api.phantombuster.com/api/v2/agents/launch',
            {
                id: params.agentId,
                argument: params.argument,
            },
            {
                headers: {
                    'X-Phantombuster-Key': config.phantombuster.apiKey,
                    'Content-Type': 'application/json',
                },
            }
        );

        return response.data.containerId;
    } catch (error) {
        console.error('PhantomBuster launch failed:', error);
        throw new Error('Failed to launch PhantomBuster agent');
    }
}

/**
 * Get agent results
 */
export async function getAgentResults(containerId: string): Promise<any> {
    try {
        const response = await axios.get(
            `https://api.phantombuster.com/api/v2/containers/fetch-result-object?id=${containerId}`,
            {
                headers: {
                    'X-Phantombuster-Key': config.phantombuster.apiKey,
                },
            }
        );

        return response.data;
    } catch (error) {
        console.error('PhantomBuster fetch results failed:', error);
        throw new Error('Failed to fetch PhantomBuster results');
    }
}

/**
 * Scrape LinkedIn posts (example usage)
 */
export async function scrapeLinkedInPosts(params: {
    profileUrl: string;
    limit?: number;
}): Promise<any[]> {
    // This is a placeholder - you'll need to configure your PhantomBuster agent ID
    const agentId = 'YOUR_LINKEDIN_AGENT_ID';

    const containerId = await launchAgent({
        agentId,
        argument: {
            profileUrl: params.profileUrl,
            numberOfPosts: params.limit || 10,
        },
    });

    // Wait for results (you might want to poll this)
    await new Promise((resolve) => setTimeout(resolve, 30000)); // Wait 30s

    const results = await getAgentResults(containerId);
    return results.data || [];
}
