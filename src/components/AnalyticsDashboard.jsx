import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import { getAnalytics } from '../api/urlApi';

const COLORS = ['blue', 'orange', 'green', 'red', 'purple'];

export default function AnalyticsDashboard() {
    const { shortCode } = useParams();
    const navigate = useNavigate();
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const data = await getAnalytics(shortCode);
                setAnalytics(data);
            } catch (err) {
                setError('Could not load analytics. Is this a valid short code?');
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, [shortCode]);

    if (loading) return <p className="loading">Loading analytics...</p>;
    if (error) return <p className="error-message">{error}</p>;

    const deviceData = Object.entries(analytics.deviceBreakdown).map(
        ([name, value]) => ({ name, value })
    );

    return (
        <div className="analytics-container">
            <button onClick={() => navigate('/')} className="back-btn">
                Back to Home
            </button>

            <h2>Analytics for /{analytics.shortCode}</h2>

            <div className="stats-card">
                <span className="stats-number">{analytics.totalClicks}</span>
                <span className="stats-label">Total Clicks</span>
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Clicks Over Time</h3>
                    {analytics.clicksPerDay.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={analytics.clicksPerDay}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="clicks"
                                    stroke="blue"
                                    strokeWidth={2}
                                    dot={{ r: 4 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="no-data">No click data yet</p>
                    )}
                </div>

                <div className="chart-card">
                    <h3>Device Breakdown</h3>
                    {deviceData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={deviceData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    dataKey="value"
                                    label={({ name, percent }) =>
                                        `${name} ${(percent * 100).toFixed(0)}%`
                                    }
                                >
                                    {deviceData.map((entry, index) => (
                                        <Cell
                                            key={entry.name}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="no-data">No device data yet</p>
                    )}
                </div>
            </div>
        </div>
    );
}