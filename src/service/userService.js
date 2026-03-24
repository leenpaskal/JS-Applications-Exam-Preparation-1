import { userUtils } from "../utils/userUtils.js";
import {api} from "./requester.js"

const BASE_URL = "http://localhost:3030"

const endpoints = {
    login: BASE_URL + "/users/login",
    register: BASE_URL + "/users/register",
    logout: BASE_URL + "/users/logout"
}

async function login(data) {
    const userData = await api.post(endpoints.login, data);
    userUtils.setUserData(userData);    
}

async function register(data) {
    const userData = await api.post(endpoints.register, data);
    userUtils.setUserData(userData);     
}

async function logout() {
    await api.get(endpoints.logout);
    userUtils.clear();     
}

export const userService = {
    login,
    register,
    logout
}