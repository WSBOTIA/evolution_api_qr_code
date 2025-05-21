import axios from 'axios';
import CONFIG from '../config'
const fetchInstances = async (serverConfig) => {
    return new Promise(async (resolve, reject) => {
        try{
            const server = `${serverConfig.EVOLUTION_API_URL}:${serverConfig.EVOLUTION_API_PORT}`
            const uri = `${server}/instance/fetchInstances`
            axios.get(uri, {
                headers : {Apikey : serverConfig.EVOLUTION_API_KEY}
            }).then(response => {
                resolve({success : true, response : {msg : "Instancias obtenidas satisfactoriamente", data : response.data}})
            }).catch(err => {
                reject({success : false, response : {msg : "Ocurrio un error al consultar el estado de conexion", error : JSON.stringify(err)}})
            })


        }catch(err){
            reject({success:false, response : {msg : "Ocurrion un error inesperado al obtener el estado de conexion", error : JSON.stringify(err)}})
        }
    })
}



const connectionState = async (serverConfig, instance) => {
    return new Promise(async (resolve, reject) => {
        try{
            const server = `${serverConfig.EVOLUTION_API_URL}:${serverConfig.EVOLUTION_API_PORT}`
            const uri = `${server}/instance/connectionState/${instance}`
            axios.get(uri, {
                headers : {Apikey : serverConfig.EVOLUTION_API_KEY}
            }).then(response => {
                resolve({success : true, response : {msg : "Estado de conexion obtenido", data : response.data}})
            }).catch(err => {
                reject({success : false, response : {msg : "Ocurrio un error al consultar el estado de conexion", error : JSON.stringify(err)}})
            })


        }catch(err){
            reject({success:false, response : {msg : "Ocurrion un error inesperado al obtener el estado de conexion", error : JSON.stringify(err)}})
        }
    })
}


const getQr = async (serverConfig, name) => {
    return new Promise(async (resolve, reject) => {
        try{
            const server = `${serverConfig.EVOLUTION_API_URL}:${serverConfig.EVOLUTION_API_PORT}`
            const uri = `${server}/instance/connect/${name}`
            axios.get(uri, {
                headers : {Apikey : serverConfig.EVOLUTION_API_KEY}
            }).then(response => {
                resolve({success : true, response : {msg : "Codigo QR obtenido satisfactoriamente", data : response.data}})
            }).catch(err => {
                reject({success : false, response : {msg : "Ocurrio un error al obtener el codigo QR", error : JSON.stringify(err)}})
            })


        }catch(err){
            reject({success:false, response : {msg : "Ocurrion un error inesperado al obtener el codigo QR", error : JSON.stringify(err)}})
        }
    })
}




export {
    fetchInstances,
    getQr,
    connectionState
}