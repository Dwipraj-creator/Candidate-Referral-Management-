import api from "./axios"

export const signupUser = (data) =>{
    return api.post("/users/signup",data)
}

export const loginUser = (data) =>{
    return api.post("/users/login",data)
}