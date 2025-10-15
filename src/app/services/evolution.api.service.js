import axios from 'axios';

const fetchInstances = async (server) => {
    return new Promise(async (resolve, reject) => {
        try {
            const { url, port, apikey } = server;
            const uri = `${url}:${port}/instance/fetchInstances`;
            axios.get(uri, {
                headers: { 'apikey': apikey }
            }).then(response => {
                resolve({ success: true, response: { msg: "Instancias obtenidas satisfactoriamente", data: response.data } });
            }).catch(err => {
                reject({ success: false, response: { msg: "Ocurrió un error al consultar las instancias", error: err.message } });
            });
        } catch (err) {
            reject({ success: false, response: { msg: "Ocurrió un error inesperado al obtener las instancias", error: err.message } });
        }
    });
};

const connectionState = async (instance, server) => {
    return new Promise(async (resolve, reject) => {
        try {
            const { url, port, apikey } = server;
            const uri = `${url}:${port}/instance/connectionState/${instance}`;
            axios.get(uri, {
                headers: { 'apikey': apikey }
            }).then(response => {
                resolve({ success: true, response: { msg: "Estado de conexión obtenido", data: response.data } });
            }).catch(err => {
                reject({ success: false, response: { msg: "Ocurrió un error al consultar el estado de conexión", error: err.message } });
            });
        } catch (err) {
            reject({ success: false, response: { msg: "Ocurrió un error inesperado al obtener el estado de conexión", error: err.message } });
        }
    });
};

const getQr = async (name, server) => {
    return new Promise(async (resolve, reject) => {
        try {
            const { url, port, apikey } = server;
            const uri = `${url}:${port}/instance/connect/${name}`;
            axios.get(uri, {
                headers: { 'apikey': apikey }
            }).then(response => {
                resolve({ success: true, response: { msg: "Código QR obtenido satisfactoriamente", data: response.data } });
            }).catch(err => {
                reject({ success: false, response: { msg: "Ocurrió un error al obtener el código QR", error: err.message } });
            });
        } catch (err) {
            reject({ success: false, response: { msg: "Ocurrió un error inesperado al obtener el código QR", error: err.message } });
        }
    });
};

export {
    fetchInstances,
    getQr,
    connectionState
};