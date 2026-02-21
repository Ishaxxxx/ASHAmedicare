import React, { useState, useEffect } from 'react';
import './HeatMap.css';

const HeatMap = ({ language }) => {
    const [heatmapData, setHeatmapData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Disease categories to display
    const diseases = ['fever', 'cough', 'diarrhea', 'headache', 'stomach_pain'];
    const diseaseLabels = {
        'fever': 'Fever',
        'cough': 'Cough',
        'diarrhea': 'Diarrhea',
        'headache': 'Headache',
        'stomach_pain': 'Stomach Pain'
    };

    // Fetch heatmap data from backend
    useEffect(() => {
        const fetchHeatmapData = async () => {
            try {
                setLoading(true);
                const response = await fetch('http://localhost:5000/api/heatmap-data');

                if (!response.ok) {
                    throw new Error('Failed to fetch heatmap data');
                }

                const result = await response.json();

                if (result.status === 'success') {
                    setHeatmapData(result.data);
                } else {
                    throw new Error(result.message || 'Failed to load data');
                }
            } catch (err) {
                console.error('Heatmap data fetch error:', err);
                setError(err.message);
                // Fallback to dummy data
                setHeatmapData([
                    { village: 'Rampur', diseases: { fever: 12, cough: 8, diarrhea: 3, headache: 5, stomach_pain: 2 } },
                    { village: 'Shivganj', diseases: { fever: 5, cough: 2, diarrhea: 7, headache: 1, stomach_pain: 4 } },
                    { village: 'Krishnanagar', diseases: { fever: 9, cough: 4, diarrhea: 2, headache: 3, stomach_pain: 1 } }
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchHeatmapData();
    }, []);

    // Calculate max value for color scaling
    const maxValue = Math.max(
        ...heatmapData.flatMap(row =>
            Object.values(row.diseases || {})
        ),
        1
    );

    const getColorIntensity = (value) => {
        if (!value || value === 0) return '#f8fafc';
        const intensity = Math.min(value / maxValue, 1);
        return `rgba(220, 38, 127, ${intensity})`;
    };

    if (loading) {
        return (
            <div className="heatmap-container">
                <div className="heatmap-loading">
                    <div className="loading-spinner"></div>
                    <p>Loading heatmap data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="heatmap-container">
            <div className="heatmap-title">
                <h3>Disease Distribution Heat Map</h3>
                {error && <p className="error-message">Using fallback data: {error}</p>}
                <p className="data-info">{heatmapData.length} villages • Real-time data from Supabase</p>
            </div>
            <div className="heatmap-grid">
                <div className="heatmap-header">
                    <div className="cell header-cell"></div>
                    {diseases.map(disease => (
                        <div key={disease} className="cell header-cell">
                            {diseaseLabels[disease]}
                        </div>
                    ))}
                </div>
                {heatmapData.map((row, index) => (
                    <div key={`${row.village}-${index}`} className="heatmap-row">
                        <div className="cell village-cell">{row.village}</div>
                        {diseases.map(disease => {
                            const value = row.diseases?.[disease] || 0;
                            return (
                                <div
                                    key={`${row.village}-${disease}`}
                                    className="cell data-cell"
                                    style={{
                                        backgroundColor: getColorIntensity(value),
                                        color: value > maxValue * 0.5 ? 'white' : 'black'
                                    }}
                                    title={`${row.village}: ${diseaseLabels[disease]} - ${value} cases`}
                                >
                                    {value}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
            <div className="heatmap-legend">
                <span>Low (0)</span>
                <div className="legend-bar"></div>
                <span>High ({maxValue})</span>
            </div>
        </div>
    );
}; export default HeatMap;
