import axios from "axios";

const API_URL = "http://localhost:5000/api/profile";

export const getProfile = async () => {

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

export const updateProfile = async (profileData) => {

    const token = localStorage.getItem("token");

    const response = await axios.put(

        API_URL,

        profileData,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data;

};

export const uploadProfilePicture = async (formData) => {

    const token = localStorage.getItem("token");

    const response = await axios.post(

        `${API_URL}/upload-image`,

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