"use client";
import React, { createContext, useState, useContext } from 'react';
import SERVERS from '../config';

const ServerContext = createContext();

export const ServerProvider = ({ children }) => {
    const [selectedServer, setSelectedServer] = useState(SERVERS[0]);

    const changeServer = (serverName) => {
        const server = SERVERS.find(s => s.name === serverName);
        if (server) {
            setSelectedServer(server);
        }
    };

    return (
        <ServerContext.Provider value={{ selectedServer, changeServer, servers: SERVERS }}>
            {children}
        </ServerContext.Provider>
    );
};

export const useServer = () => useContext(ServerContext);