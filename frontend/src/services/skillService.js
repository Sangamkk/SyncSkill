import axios from "axios";

const API_URL = "http://localhost:5000/api/skills";

export const getSkills = async () => {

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

export const addSkill = async (skillData) => {

    const token = localStorage.getItem("token");

    const response = await axios.post(

        API_URL,

        skillData,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data;

};

export const updateSkill = async (id, skillData) => {

    const token = localStorage.getItem("token");

    const response = await axios.put(

        `${API_URL}/${id}`,

        skillData,

        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }

    );

    return response.data;

};

export const deleteSkill = async (id) => {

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