
const CONFIG = {
    servers: [
        {
            id: "server1",
            name: "Server 1 (Default)",
            EVOLUTION_API_URL: process.env.EVOLUTION_API_URL || "http://localhost",
            EVOLUTION_API_PORT: process.env.EVOLUTION_API_PORT || 8080,
            EVOLUTION_API_KEY: process.env.EVOLUTION_API_KEY || "429683C4C977415CAAFCCE10F7D57E11"
        },
        {
            id: "server2",
            name: "Server 2 (Alternative)",
            EVOLUTION_API_URL: process.env.ALT_EVOLUTION_API_URL || "http://anotherhost",
            EVOLUTION_API_PORT: process.env.ALT_EVOLUTION_API_PORT || 8081,
            EVOLUTION_API_KEY: process.env.ALT_EVOLUTION_API_KEY || "anotherapikeyhere"
        }
    ]
};

export default CONFIG;