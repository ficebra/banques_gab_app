import { useState } from 'react'

export default function AuthSection({ user, login, logout, register, isAdmin }) {
    const [showRegister, setShowRegister] = useState(false)
    const [formData, setFormData] = useState({
        loginEmail: '',
        loginPassword: '',
        registerName: '',
        registerEmail: '',
        registerPassword: ''
    })

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleLogin = (e) => {
        e.preventDefault()
        const success = login(formData.loginEmail, formData.loginPassword)
        if (success) {
            setFormData({
                ...formData,
                loginEmail: '',
                loginPassword: ''
            })
        }
    }

    const handleRegister = (e) => {
        e.preventDefault()
        const success = register(formData.registerName, formData.registerEmail, formData.registerPassword)
        if (success) {
            setShowRegister(false)
            setFormData({
                loginEmail: formData.registerEmail,
                loginPassword: formData.registerPassword,
                registerName: '',
                registerEmail: '',
                registerPassword: ''
            })
        }
    }

    if (user) {
        return (
            <div className="section">
                <div className="user-info">
                    <span>
                        👤 <strong>{user.name}</strong>
                        {isAdmin() && <span className="admin-badge">ADMIN</span>}
                    </span>
                    <button onClick={logout} className="btn-secondary logout-btn">
                        Déconnexion
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="section">
            {!showRegister ? (
                <div>
                    <h3>Connexion</h3>
                    <form onSubmit={handleLogin}>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Email:</label>
                                <input
                                    type="email"
                                    name="loginEmail"
                                    value={formData.loginEmail}
                                    onChange={handleInputChange}
                                    placeholder="admin@bank.ci"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Mot de passe:</label>
                                <input
                                    type="password"
                                    name="loginPassword"
                                    value={formData.loginPassword}
                                    onChange={handleInputChange}
                                    placeholder="admin123"
                                    required
                                />
                            </div>
                        </div>
                        <button type="submit">Se connecter</button>
                        <button
                            type="button"
                            onClick={() => setShowRegister(true)}
                            className="btn-secondary"
                        >
                            Créer un compte
                        </button>
                    </form>
                    <div className="admin-info">
                        <p><strong>Compte Admin:</strong> admin@bank.ci / admin123</p>
                    </div>
                </div>
            ) : (
                <div>
                    <h3>Créer un compte</h3>
                    <form onSubmit={handleRegister}>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Nom:</label>
                                <input
                                    type="text"
                                    name="registerName"
                                    value={formData.registerName}
                                    onChange={handleInputChange}
                                    placeholder="Votre nom"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Email:</label>
                                <input
                                    type="email"
                                    name="registerEmail"
                                    value={formData.registerEmail}
                                    onChange={handleInputChange}
                                    placeholder="votre@email.com"
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Mot de passe:</label>
                            <input
                                type="password"
                                name="registerPassword"
                                value={formData.registerPassword}
                                onChange={handleInputChange}
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        <button type="submit">Créer le compte</button>
                        <button
                            type="button"
                            onClick={() => setShowRegister(false)}
                            className="btn-secondary"
                        >
                            Retour
                        </button>
                    </form>
                </div>
            )}
        </div>
    )
}