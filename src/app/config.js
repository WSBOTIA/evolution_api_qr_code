const SERVERS = [
    {
        name: "Servidor Principal",
        url: process.env.EVOLUTION_API_URL || "http://localhost",
        port: process.env.EVOLUTION_API_PORT || 8080,
        apikey: process.env.EVOLUTION_API_KEY || "429683C4C977415CAAFCCE10F7D57E11"
    }
    // Añade más servidores aquí si es necesario
    // {
    //     name: "Otro Servidor",
    //     url: "http://otro-servidor.com",
    //     port: 8081,
    //     apikey: "OTRA_API_KEY"
    // }
];

export default SERVERS;