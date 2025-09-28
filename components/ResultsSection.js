import BankCard from './BankCard'

export default function ResultsSection({ results, user, onUpdateGab }) {
    if (!results || results.length === 0) {
        return null
    }

    return (
        <div className="section">
            <h3>📋 Résultats ({results.length} banque{results.length > 1 ? 's' : ''})</h3>
            <div className="banks-grid">
                {results.map((bank, index) => (
                    <BankCard
                        key={`${bank.name}-${bank.city}-${bank.commune}-${index}`}
                        bank={bank}
                        user={user}
                        onUpdateGab={onUpdateGab}
                    />
                ))}
            </div>
        </div>
    )
}