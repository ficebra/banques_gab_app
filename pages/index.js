import { useState, useEffect } from 'react'
import Head from 'next/head'
import AuthSection from '../components/AuthSection'
import SearchSection from '../components/SearchSection'
import AdminSection from '../components/AdminSection'
import ResultsSection from '../components/ResultsSection'
import { useAuth } from '../hooks/useAuth'
import { useData } from '../hooks/useData'

export default function Home() {
    const { user, login, logout, register, isAdmin } = useAuth()
    const { cities, banks, addBank, addCity, addCommune, updateGabStatus, searchBanks, searchByName } = useData()
    const [searchResults, setSearchResults] = useState([])
    const [searchType, setSearchType] = useState('location')

    const handleSearch = async (type, params) => {
        let results = []
        if (type === 'location') {
            results = searchBanks(params.city, params.commune)
        } else if (type === 'name') {
            results = searchByName(params.searchTerm)
        }
        setSearchResults(results)
    }

    const handleUpdateGab = (bankName, status, city, commune) => {
        if (!user) {
            alert('Connectez-vous pour modifier l\'état du GAB')
            return
        }

        updateGabStatus(bankName, status, user, city, commune)

        // Refresh search results
        if (searchType === 'location' && city && commune) {
            const results = searchBanks(city, commune)
            setSearchResults(results)
        } else if (searchType === 'name') {
            // Re-search with current term
            const searchInput = document.getElementById('bankNameInput')
            if (searchInput && searchInput.value) {
                const results = searchByName(searchInput.value)
                setSearchResults(results)
            }
        }
    }

    return (
        <>
            <Head>
                <title>Banques & GAB - Localisateur</title>
                <meta name="description" content="Trouvez les banques et vérifiez la disponibilité des GAB" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <div className="container">
                <div className="header">
                    <h1>🏦 Banques & GAB</h1>
                    <p>Trouvez les banques et vérifiez la disponibilité des GAB dans votre région</p>
                </div>

                <AuthSection
                    user={user}
                    login={login}
                    logout={logout}
                    register={register}
                    isAdmin={isAdmin}
                />

                <SearchSection
                    cities={cities}
                    onSearch={handleSearch}
                    onSearchTypeChange={setSearchType}
                />

                {isAdmin() && (
                    <AdminSection
                        cities={cities}
                        addBank={addBank}
                        addCity={addCity}
                        addCommune={addCommune}
                        user={user}
                    />
                )}

                <ResultsSection
                    results={searchResults}
                    user={user}
                    onUpdateGab={handleUpdateGab}
                />
            </div>
        </>
    )
}