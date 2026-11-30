import axios from 'axios';

const API_URL = '/api/usuarios';

export const listarUsuarios = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const crearUsuario = async (usuario) => {
    const response = await axios.post(API_URL, usuario);
    return response.data;
};