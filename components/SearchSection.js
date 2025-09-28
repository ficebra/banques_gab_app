import { useState } from 'react'

export default function SearchSection({ cities, onSearch, onSearchTypeChange }) {
    const [activeTab, setActiveTab] = useState('location')
    const [locationSearch, setLocationSearch] = useState({ city: '', commune: '' })
    const [nameSearch, setNameSearch] = useState('')

    const handleTabChange = (tab) => {
        setActiveTab(tab)
        onSearchTypeChange(tab)
        // Clear results when switching tabs
        onSearch(tab, { searchTerm: '', city: '', commune: '' })
    }

    const handleCityChange = (e) => {
        const city = e.target.value
        setLocationSearch({ city, commune: '' })
    }

    const handleCommuneChange = (e) => {
        const commune = e.target.value
        setLocationSearch(prev => ({ ...prev, commune }))
        if (locationSearch.city && commune) {
            onSearch('location', { city: locationSearch.city, commune })
        } else {
            onSearch('location', { city: '', commune: '' })
        }
    }

    const handleNameSearch = (e) => {
        const searchTerm = e.target.value
        setNameSearch(searchTerm)
        if (searchTerm.length >= 2) {
            onSearch('name', { searchTerm })
        } else {
            onSearch('name', { searchTerm: '' })
        }
    }

    return (
        <div className="section">
            <h3>🔍 Rechercher des banques</h3>
            <div className="tabs">
                <button
                    className={`tab-button ${activeTab === 'location' ? 'active' : ''}`}
                    onClick={() => handleTabChange('location')}
                >
                    📍 Par localisation
                </button>
                <button
                    className={`tab-button ${activeTab === 'name' ? 'active' : ''}`}
                    onClick={() => handleTabChange('name')}
                >
                    🏦 Par banque
                </button>
            </div>

            {activeTab === 'location' ? (
                <div className="form-row">
                    <div className="form-group">
                        <label>Ville:</label>
                        <select value={locationSearch.city} onChange={handleCityChange}>
                            <option value="">Sélectionnez une ville</option>
                            {Object.keys(cities).map(city => (
                                <option key={city} value={city}>{city}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Commune:</label>
                        <select
                            value={locationSearch.commune}
                            onChange={handleCommuneChange}
                            disabled={!locationSearch.city}
                        >
                            <option value="">Sélectionnez une commune</option>
                            {locationSearch.city && cities[locationSearch.city]?.map(commune => (
                                <option key={commune} value={commune}>{commune}</option>
                            ))}
                        </select>
                    </div>
                </div>
            ) : (
                <div className="form-group">
                    <label>Nom de la banque:</label>
                    <input
                        type="text"
                        id="bankNameInput"
                        value={nameSearch}
                        onChange={handleNameSearch}
                        placeholder="SGBCI, BICICI, Ecobank..."
                    />
                </div>
            )}
        </div>
    )
}