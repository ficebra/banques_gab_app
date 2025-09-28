import { useState } from 'react'

export default function AdminSection({ cities, addBank, addCity, addCommune, user }) {
    const [activeTab, setActiveTab] = useState('bank')
    const [bankForm, setBankForm] = useState({
        city: '',
        commune: '',
        name: '',
        address: '',
        gabStatus: 'unknown'
    })
    const [cityForm, setCityForm] = useState({
        name: '',
        communes: ''
    })
    const [communeForm, setCommuneForm] = useState({
        city: '',
        name: ''
    })

    const resetBankForm = () => {
        setBankForm({
            city: '',
            commune: '',
            name: '',
            address: '',
            gabStatus: 'unknown'
        })
    }

    const resetCityForm = () => {
        setCityForm({ name: '', communes: '' })
    }

    const resetCommuneForm = () => {
        setCommuneForm({ city: '', name: '' })
    }

    const handleBankSubmit = (e) => {
        e.preventDefault()
        if (!bankForm.city || !bankForm.commune || !bankForm.name || !bankForm.address) {
            alert('Veuillez remplir tous les champs')
            return
        }

        const success = addBank(
            bankForm.city,
            bankForm.commune,
            bankForm.name,
            bankForm.address,
            bankForm.gabStatus,
            user
        )

        if (success) {
            resetBankForm()
        }
    }

    const handleCitySubmit = (e) => {
        e.preventDefault()
        if (!cityForm.name || !cityForm.communes) {
            alert('Veuillez remplir tous les champs')
            return
        }

        const communes = cityForm.communes.split(',').map(c => c.trim()).filter(c => c)
        if (communes.length === 0) {
            alert('Veuillez saisir au moins une commune')
            return
        }

        const success = addCity(cityForm.name, communes)
        if (success) {
            resetCityForm()
        }
    }

    const handleCommuneSubmit = (e) => {
        e.preventDefault()
        if (!communeForm.city || !communeForm.name) {
            alert('Veuillez remplir tous les champs')
            return
        }

        const success = addCommune(communeForm.city, communeForm.name)
        if (success) {
            resetCommuneForm()
        }
    }

    return (
        <div className="section">
            <h3>⚙️ Administration</h3>
            <div className="tabs">
                <button
                    className={`tab-button ${activeTab === 'bank' ? 'active' : ''}`}
                    onClick={() => setActiveTab('bank')}
                >
                    ➕ Banques
                </button>
                <button
                    className={`tab-button ${activeTab === 'city' ? 'active' : ''}`}
                    onClick={() => setActiveTab('city')}
                >
                    🏙️ Villes
                </button>
                <button
                    className={`tab-button ${activeTab === 'commune' ? 'active' : ''}`}
                    onClick={() => setActiveTab('commune')}
                >
                    🏘️ Communes
                </button>
            </div>

            {activeTab === 'bank' && (
                <form onSubmit={handleBankSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Ville:</label>
                            <select
                                value={bankForm.city}
                                onChange={(e) => setBankForm({ ...bankForm, city: e.target.value, commune: '' })}
                                required
                            >
                                <option value="">Sélectionnez une ville</option>
                                {Object.keys(cities).map(city => (
                                    <option key={city} value={city}>{city}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Commune:</label>
                            <select
                                value={bankForm.commune}
                                onChange={(e) => setBankForm({ ...bankForm, commune: e.target.value })}
                                disabled={!bankForm.city}
                                required
                            >
                                <option value="">Sélectionnez une commune</option>
                                {bankForm.city && cities[bankForm.city]?.map(commune => (
                                    <option key={commune} value={commune}>{commune}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Nom de la banque:</label>
                            <input
                                type="text"
                                value={bankForm.name}
                                onChange={(e) => setBankForm({ ...bankForm, name: e.target.value })}
                                placeholder="SGBCI - Agence"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Adresse:</label>
                            <input
                                type="text"
                                value={bankForm.address}
                                onChange={(e) => setBankForm({ ...bankForm, address: e.target.value })}
                                placeholder="Boulevard..."
                                required
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>État GAB:</label>
                        <select
                            value={bankForm.gabStatus}
                            onChange={(e) => setBankForm({ ...bankForm, gabStatus: e.target.value })}
                        >
                            <option value="unknown">Inconnu</option>
                            <option value="available">Disponible</option>
                            <option value="unavailable">Indisponible</option>
                        </select>
                    </div>
                    <button type="submit" className="btn-success">➕ Ajouter</button>
                </form>
            )}

            {activeTab === 'city' && (
                <form onSubmit={handleCitySubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Nom de la ville:</label>
                            <input
                                type="text"
                                value={cityForm.name}
                                onChange={(e) => setCityForm({ ...cityForm, name: e.target.value })}
                                placeholder="Nouvelle ville"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Communes (séparées par virgules):</label>
                            <input
                                type="text"
                                value={cityForm.communes}
                                onChange={(e) => setCityForm({ ...cityForm, communes: e.target.value })}
                                placeholder="Centre-ville, Commerce"
                                required
                            />
                        </div>
                    </div>
                    <button type="submit" className="btn-success">➕ Ajouter ville</button>
                </form>
            )}

            {activeTab === 'commune' && (
                <form onSubmit={handleCommuneSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Ville:</label>
                            <select
                                value={communeForm.city}
                                onChange={(e) => setCommuneForm({ ...communeForm, city: e.target.value })}
                                required
                            >
                                <option value="">Sélectionnez une ville</option>
                                {Object.keys(cities).map(city => (
                                    <option key={city} value={city}>{city}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Nom de la commune:</label>
                            <input
                                type="text"
                                value={communeForm.name}
                                onChange={(e) => setCommuneForm({ ...communeForm, name: e.target.value })}
                                placeholder="Nouvelle commune"
                                required
                            />
                        </div>
                    </div>
                    <button type="submit" className="btn-success">➕ Ajouter commune</button>
                </form>
            )}
        </div>
    )
}