import React from 'react';
import { FaUserShield, FaMapMarkedAlt } from 'react-icons/fa';
import HeatMap from './HeatMap';
import './AdminProfile.css';

const AdminProfile = ({ language, currentUser }) => {
    return (
        <div className="admin-profile-container">
            <div className="admin-header">
                <FaUserShield className="admin-icon" />
                <h2>Admin Profile</h2>
                <p>Welcome, {currentUser?.name || 'Admin'}!</p>
            </div>
            <div className="admin-options">
                <h3>Analytics & Visualization</h3>
                <div className="heatmap-section">
                    <FaMapMarkedAlt className="heatmap-icon" />
                    <h4>Disease Heat Map</h4>
                    <HeatMap language={language} />
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;
