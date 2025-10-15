import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({
    name: 'Weather Data Fetcher',
    version: '1.0.0'
});

async function getWeatherByCity(city= ''){
    if(city.toLowerCase() == 'patiala'){
        return { temp: '30c', forecast: 'chances of heavy rain' }
    }

    if(city.toLowerCase() == 'delhi'){
        return { temp: '40c', forecast: 'chances of high warm wind' }
    }

    return { temp: null, forecast: 'Unable to get data.' }
}

server.registerTool(
    'getWeatherDataByCityName',
    {
        description: 'Get simple weather data for a city',
        inputSchema: {
            city: z.string().describe('City name, e.g. Patiala')
        }
    },
    async ({ city }) => {
        const data = await getWeatherByCity(city)
        return {
            content: [
                { type: 'text', text: JSON.stringify(data) }
            ]
        }
    }
)


async function init(){
    const transport = new StdioServerTransport();
    await server.connect(transport);
}

init();