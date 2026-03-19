import {api} from "./requester.js"

const BASE_URL = "http://localhost:3030"
const endpoints = {
    getAllMotors: "/data/motorcycles?sortBy=_createdOn%20desc",
    createMotor: "/data/motorcycles",
    motorById: (id) => `/data/motorcycles/${id}`,
    searchByQuery: (query) => `/data/motorcycles?where=model%20LIKE%20%22${query}%22`
}

async function getAllMotors(){
    return await api.get(BASE_URL+endpoints.getAllMotors)
}

async function getMotorById(id){
    return await api.get(BASE_URL+endpoints.motorById(id))
}

async function createMotor(data) {
    return await api.post(BASE_URL + endpoints.createMotor, data)
}

async function deleteMotor(id) {
    return await api.del(BASE_URL + endpoints.motorById(id));
}

async function updateMotor(id, data) {
    return await api.update(BASE_URL + endpoints.motorById(id), data);
}

async function searchMotor(query) {
    return await api.get(BASE_URL + endpoints.searchByQuery(query));
}

export const dataService = {
    getAllMotors,
    getMotorById,
    createMotor,
    deleteMotor,
    updateMotor,
    searchMotor
}