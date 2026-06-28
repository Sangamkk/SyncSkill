import axios from "axios";

const API_URL = "http://localhost:5000/api/certificates";

export const uploadCertificate = async (formData) => {

    const token = localStorage.getItem("token");

    const response = await axios.post(

        `${API_URL}/upload`,

        formData,

        {
            headers: {
                "Content-Type": "multipart/form-data",
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data;

};

export const getCertificates = async () => {

    const token = localStorage.getItem("token");

    const response = await axios.get(

        API_URL,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data;

};

export const getCertificateById = async (id) => {

    const token = localStorage.getItem("token");

    const response = await axios.get(

        `${API_URL}/${id}`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data;

};

export const deleteCertificate = async (id) => {

    const token = localStorage.getItem("token");

    const response = await axios.delete(

        `${API_URL}/${id}`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data;

};