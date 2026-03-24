import {api} from "./requester.js"

const BASE_URL = "http://localhost:3030"
const endpoints = {
    getAllItems: "/data/solutions?sortBy=_createdOn%20desc",
    createItem: "/data/solutions",
    itemById: (id) => `/data/solutions/${id}`,
    itemLiked: "/data/likes"
}

async function getAllItems(){
    return await api.get(BASE_URL+endpoints.getAllItems)
}

async function getItemById(id){
    return await api.get(BASE_URL+endpoints.itemById(id))
}

async function createItems(data) {
    return await api.post(BASE_URL + endpoints.createItem, data)
}

async function deleteItem(id) {
    return await api.del(BASE_URL + endpoints.itemById(id));
}

async function updateItem(id, data) {
    return await api.update(BASE_URL + endpoints.itemById(id), data);
}

async function itemLiked(solutionId) {
    return await api.post(BASE_URL + endpoints.itemLiked, {solutionId})
}

async function getLikesCount(solutionId) {
  return api.get(`http://localhost:3030/data/likes?where=solutionId%3D%22${solutionId}%22&distinct=_ownerId&count`);
}

async function getUserLike(solutionId, userId) {
  return api.get(`http://localhost:3030/data/likes?where=solutionId%3D%22${solutionId}%22%20and%20_ownerId%3D%22${userId}%22&count`);
}

export const dataService = {
    getAllItems,
    getItemById,
    createItems,
    deleteItem,
    updateItem,
    itemLiked,
    getLikesCount,
    getUserLike
}