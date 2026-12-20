
import api from './api'

async function signUp(formData){
    await api.post('/auth/sign-up',formData)
}

async function signIn(formData){
    const response = await api.post('/auth/sign-in',formData)
    const token = response.data.token
    localStorage.setItem('token', token);
    return JSON.parse(atob(token.split('.')[1]))
}



function logout(){

    localStorage.removeItem("token");

}

export {
  signUp,
  signIn,
  logout
};
