"use client";
import React from 'react';
import { useServer } from '../context/ServerContext';

const ServerSelector = () => {
    const { selectedServer, changeServer, servers } = useServer();

    const handleServerChange = (e) => {
        changeServer(e.target.value);
    };

    return (
        <div className="mb-3">
            <label htmlFor="server-selector" className="form-label">Seleccionar Servidor</label>
            <select
                id="server-selector"
                className="form-select"
                value={selectedServer.name}
                onChange={handleServerChange}
            >
                {servers.map(server => (
                    <option key={server.name} value={server.name}>
                        {server.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default ServerSelector;