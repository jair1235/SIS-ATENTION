import axios from 'axios';

const API_URL = '/api/solicitudes';

export const listarSolicitudes = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const crearSolicitud = async (solicitud) => {
    const response = await axios.post(API_URL, solicitud);
    return response.data;
};

export const cambiarEstadoSolicitud = async (id, nuevoEstado) => {
    const response = await axios.patch(`${API_URL}/${id}/estado`, null, {
        params: { nuevoEstado },
    });
    return response.data;
};
