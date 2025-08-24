import React, { useState, useMemo } from 'react';
import useRole from '../../hooks/useRole';

// Icons (using emojis as fallback)
const FaPhone = () => <span>📞</span>;
const FaEnvelope = () => <span>✉️</span>;
const FaMapMarkerAlt = () => <span>📍</span>;
const FaUserTie = () => <span>👔</span>;

// Default space stations with contact information
const defaultSpaceStations = [
  {
    id: 'iss',
    name: 'International Space Station (ISS)',
    type: 'space_station',
    location: 'Low Earth Orbit (408 km average altitude)',
    latitude: 51.6,
    longitude: 0.1,
    status: 'Operational',
    contact: {
      chairperson: 'Dr. Kathryn Lueders',
      email: 'iss-coordination@nasa.gov',
      phone: '+1 281-483-0123',
      address: 'NASA Johnson Space Center, Houston, TX 77058, USA'
    }
  },
  {
    id: 'tianhe',
    name: 'Tianhe Core Module (China Space Station)',
    type: 'space_station',
    location: 'Low Earth Orbit (340-450 km altitude)',
    latitude: 41.5,
    longitude: 19.1,
    status: 'Operational',
    contact: {
      chairperson: 'Mr. Hao Chun',
      email: 'cmsa@cnsa.gov.cn',
      phone: '+86 10 6876 1114',
      address: 'China Manned Space Agency, Beijing, China'
    }
  }
];

const GroundStations = () => {
    // Mock ground stations data
    const [groundStations, setGroundStations] = useState([
        {
            id: 1,
            name: 'Bangalore Station',
            location: 'Bangalore, India',
            latitude: 12.9716,
            longitude: 77.5946,
            elevation: 920,
            status: 'Operational',
            description: 'Primary ground station for LEO satellite tracking'
        },
        {
            id: 2,
            name: 'Chennai Station',
            location: 'Chennai, India',
            latitude: 13.0827,
            longitude: 80.2707,
            elevation: 6.7,
            status: 'Operational',
            description: 'Secondary ground station for weather satellites'
        },
        {
            id: 3,
            name: 'Lucknow Station',
            location: 'Lucknow, India',
            latitude: 26.8467,
            longitude: 80.9462,
            elevation: 123,
            status: 'Maintenance',
            description: 'Tertiary ground station for backup operations'
        }
    ]);

    const [showAddModal, setShowAddModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { isAdmin, isEngineer } = useRole();

    const [newGroundStation, setNewGroundStation] = useState({
        name: '',
        location: '',
        latitude: '',
        longitude: '',
        elevation: '',
        status: 'Operational',
        description: ''
    });

    const handleAddGroundStation = (e) => {
        e.preventDefault();
        try {
            const formattedData = {
                id: Date.now(), // Generate a unique ID
                name: newGroundStation.name.trim(),
                location: newGroundStation.location.trim(),
                latitude: parseFloat(newGroundStation.latitude),
                longitude: parseFloat(newGroundStation.longitude),
                elevation: newGroundStation.elevation ? parseFloat(newGroundStation.elevation) : null,
                status: newGroundStation.status,
                description: newGroundStation.description.trim() || ''
            };

            if (!formattedData.name || !formattedData.location || 
                isNaN(formattedData.latitude) || isNaN(formattedData.longitude)) {
                throw new Error('Please fill in all required fields with valid values');
            }

            // Add the new station to the local state
            setGroundStations(prev => [...prev, formattedData]);
            
            // Reset the form
            setNewGroundStation({
                name: '',
                location: '',
                latitude: '',
                longitude: '',
                elevation: '',
                status: 'Operational',
                description: ''
            });
            
            // Close the modal
            setShowAddModal(false);
        } catch (error) {
            console.error("Error adding ground station:", error);
            alert(error.message || "Failed to add ground station. Please try again.");
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewGroundStation(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Filter out any null or undefined stations
    const validGroundStations = useMemo(() => 
        groundStations.filter(station => station && typeof station === 'object' && 'name' in station)
    , [groundStations]);

    if (loading) {
        return <div className="flex justify-center items-center h-screen">Loading ground stations...</div>;
    }

    if (error) {
        return <div className="text-red-500 p-4">Error: {error}</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="space-y-8">
                <h1 className="text-3xl font-bold text-white mb-6">Ground Stations & Space Stations</h1>

                {/* Space Stations Section */}
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">Space Stations</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {defaultSpaceStations.map((station) => (
                            <div key={station.id} className="bg-white rounded-lg shadow-md overflow-hidden border-l-4 border-blue-500">
                                <div className="p-6">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-xl font-semibold text-gray-800">{station.name}</h3>
                                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                            Space Station
                                        </span>
                                    </div>
                                    <div className="mt-2 flex items-center text-gray-600">
                                        <FaMapMarkerAlt className="mr-2" />
                                        <span>{station.location}</span>
                                    </div>
                                    
                                    <div className="mt-4 space-y-3">
                                        <div className="flex items-center">
                                            <FaUserTie className="text-gray-500 mr-2" />
                                            <span className="text-sm">{station.contact.chairperson}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <FaEnvelope className="text-gray-500 mr-2" />
                                            <a href={`mailto:${station.contact.email}`} className="text-sm text-blue-600 hover:underline">
                                                {station.contact.email}
                                            </a>
                                        </div>
                                        <div className="flex items-center">
                                            <FaPhone className="text-gray-500 mr-2" />
                                            <a href={`tel:${station.contact.phone}`} className="text-sm text-gray-700">
                                                {station.contact.phone}
                                            </a>
                                        </div>
                                    </div>
                                    
                                    <div className="mt-4 pt-4 border-t border-gray-200">
                                        <p className="text-sm text-gray-500">{station.contact.address}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Ground Stations Section */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold text-white">Ground Stations</h2>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="px-4 py-2 bg-space-blue text-white rounded-md hover:bg-space-blue-dark transition"
                        >
                            Add New Ground Station
                        </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {validGroundStations.map((station) => (
                            <div key={station.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                                <div className="p-6">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-xl font-semibold text-gray-800">{station.name}</h3>
                                        <span className={`px-2 py-1 rounded text-sm ${
                                            station.status === 'Operational' ? 'bg-green-100 text-green-800' :
                                            station.status === 'Maintenance' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                            {station.status}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 mt-2">{station.location}</p>
                                    <div className="mt-4 space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-500">Coordinates:</span>
                                            <span className="text-gray-800">
                                                {station.latitude}°, {station.longitude}°
                                            </span>
                                        </div>
                                        {station.elevation && (
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-500">Elevation:</span>
                                                <span className="text-gray-800">{station.elevation}m</span>
                                            </div>
                                        )}
                                    </div>
                                    {station.description && (
                                        <p className="mt-4 text-sm text-gray-600">{station.description}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Add Ground Station Modal */}
            {showAddModal && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
                    <div className="bg-white rounded-lg p-8 max-w-md w-full">
                        <h2 className="text-2xl font-bold mb-4">Add New Ground Station</h2>
                        <form onSubmit={handleAddGroundStation}>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                                    Station Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={newGroundStation.name}
                                    onChange={handleInputChange}
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="location">
                                    Location
                                </label>
                                <input
                                    type="text"
                                    id="location"
                                    name="location"
                                    value={newGroundStation.location}
                                    onChange={handleInputChange}
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="latitude">
                                        Latitude
                                    </label>
                                    <input
                                        type="number"
                                        step="0.0001"
                                        id="latitude"
                                        name="latitude"
                                        value={newGroundStation.latitude}
                                        onChange={handleInputChange}
                                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="longitude">
                                        Longitude
                                    </label>
                                    <input
                                        type="number"
                                        step="0.0001"
                                        id="longitude"
                                        name="longitude"
                                        value={newGroundStation.longitude}
                                        onChange={handleInputChange}
                                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="elevation">
                                    Elevation (meters)
                                </label>
                                <input
                                    type="number"
                                    step="0.1"
                                    id="elevation"
                                    name="elevation"
                                    value={newGroundStation.elevation}
                                    onChange={handleInputChange}
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="status">
                                    Status
                                </label>
                                <select
                                    id="status"
                                    name="status"
                                    value={newGroundStation.status}
                                    onChange={handleInputChange}
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                >
                                    <option value="Operational">Operational</option>
                                    <option value="Maintenance">Maintenance</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
                                    Description
                                </label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={newGroundStation.description}
                                    onChange={handleInputChange}
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    rows="3"
                                />
                            </div>
                            <div className="flex justify-end space-x-2">
                                <button
                                    type="button"
                                    onClick={() => setShowAddModal(false)}
                                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
                                >
                                    Add Station
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GroundStations;
