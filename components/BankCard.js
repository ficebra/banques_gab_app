export default function BankCard({ bank, user, onUpdateGab }) {
    const getGabText = (status) => {
        switch (status) {
            case 'available': return 'Disponible'
            case 'unavailable': return 'Indisponible'
            default: return 'Inconnu'
        }
    }

    const getUpdateInfo = (bank) => {
        if (!bank.lastUpdate) {
            return (
                <div className="update-info">
                    🕐 <strong>Dernière mise à jour:</strong> Aucune information
                </div>
            )
        }

        const date = new Date(bank.lastUpdate)
        const now = new Date()
        const diffTime = Math.abs(now - date)
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
        const diffHours = Math.floor(diffTime / (1000 * 60 * 60))
        const diffMinutes = Math.floor(diffTime / (1000 * 60))

        let timeAgo
        if (diffDays > 0) {
            timeAgo = `il y a ${diffDays} jour${diffDays > 1 ? 's' : ''}`
        } else if (diffHours > 0) {
            timeAgo = `il y a ${diffHours} heure${diffHours > 1 ? 's' : ''}`
        } else if (diffMinutes > 0) {
            timeAgo = `il y a ${diffMinutes} minute${diffMinutes > 1 ? 's' : ''}`
        } else {
            timeAgo = 'à l\'instant'
        }

        return (
            <div className="update-info">
                <div>
                    🕐 <strong>Dernière mise à jour:</strong>{' '}
                    <span className="update-date">
                        {date.toLocaleDateString('fr-FR')} à{' '}
                        {date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </span>{' '}
                    ({timeAgo})
                </div>
                <div>
                    👤 <strong>Mis à jour par:</strong>{' '}
                    <span className="update-user">{bank.updatedBy}</span>
                </div>
            </div>
        )
    }

    const handleUpdateGab = (status) => {
        onUpdateGab(bank.name, status, bank.city, bank.commune)
    }

    return (
        <div className="bank-card">
            <div className="bank-name">{bank.name}</div>
            <div className="bank-address">📍 {bank.address}</div>
            {bank.city && bank.commune && (
                <div className="bank-address">🏙️ {bank.commune}, {bank.city}</div>
            )}
            <div className="gab-status">
                <span><strong>État du GAB:</strong></span>
                <span className={`status-indicator status-${bank.gab}`}>
                    {getGabText(bank.gab)}
                </span>
            </div>
            {getUpdateInfo(bank)}
            {user ? (
                <div className="gab-actions">
                    <button
                        onClick={() => handleUpdateGab('available')}
                        className="btn-success"
                    >
                        ✓ Disponible
                    </button>
                    <button
                        onClick={() => handleUpdateGab('unavailable')}
                        className="btn-danger"
                    >
                        ✗ Indisponible
                    </button>
                </div>
            ) : (
                <p className="connect-message">
                    Connectez-vous pour signaler l&apos;état du GAB
                </p>
            )}
        </div>
    )
}