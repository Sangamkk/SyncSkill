import axios from "axios";

const API = "http://localhost:5000/api/organization";

const getConfig = () => {

    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

};

// Dashboard

export const getOrganizationDashboard = async () => {

    const res = await axios.get(
        `${API}/dashboard`,
        getConfig()
    );

    return res.data;

};

// Pending Certificates

export const getPendingCertificates = async () => {

    const res = await axios.get(
        `${API}/pending-certificates`,
        getConfig()
    );

    return res.data;

};

// Get Certificate Details

export const getCertificateById = async (id) => {

    const res = await axios.get(
        `${API}/certificate/${id}`,
        getConfig()
    );

    return res.data;

};

// Predict Certificate

export const predictCertificate = async (id) => {

    const res = await axios.post(
        `${API}/predict/${id}`,
        {},
        getConfig()
    );

    return res.data;

};

// Approve Certificate

export const approveCertificate = async (id) => {

    const res = await axios.put(
        `${API}/approve/${id}`,
        {},
        getConfig()
    );

    return res.data;

};

// Reject Certificate

export const rejectCertificate = async (id) => {

    const res = await axios.put(
        `${API}/reject/${id}`,
        {},
        getConfig()
    );

    return res.data;

};

// Verification History

export const getVerificationHistory = async () => {

    const res = await axios.get(
        `${API}/history`,
        getConfig()
    );

    return res.data;

};

// Verified Certificates

export const getVerifiedCertificates = async () => {

    const res = await axios.get(
        `${API}/verified`,
        getConfig()
    );

    return res.data;

};