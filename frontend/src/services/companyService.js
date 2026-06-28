import axios from "axios";

const API_URL = "http://localhost:5000/api/company";

export const searchCertificate = async (email) => {

    const token = localStorage.getItem("token");

    const response = await axios.get(

        `${API_URL}/search/${email}`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data;

};

export const verifyCertificate = async (certificateId) => {
    const API_URL = "http://localhost:5000/api/company";
    const response = await axios.post(

        `${API_URL}/verify`,

        {

            certificateId

        }

    );

    return response.data;

};

export const verifyBlockchain = async (certificateId) => {

    const token = localStorage.getItem("token");

    const response = await axios.get(

       `${API_URL}/verify/${certificateId}`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;

};

export const getCompanyDashboard = async () => {

    const token = localStorage.getItem("token");

    const response = await axios.get(

        `${API_URL}/verify/${certificateId}`,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data;

};