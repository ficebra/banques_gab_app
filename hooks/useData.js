// hooks/useData.js
import { useState, useCallback } from 'react'

const initialCities = {
    'Abidjan': ['Cocody', 'Yopougon', 'Plateau', 'Marcory', 'Adjamé', 'Treichville'],
    'Bouaké': ['Centre-ville', 'Gonfreville', 'Air France', 'Koko'],
    'Yamoussoukro': ['Centre-ville', 'Habitat', 'Millionnaire', 'N\'Gokro'],
    'San-Pédro': ['Centre-ville', 'Balmer', 'Bardot'],
    'Daloa': ['Centre-ville', 'Commerce', 'Tazibouo']
}

const initialBanks = {
    'Abidjan': {
        'Cocody': [
            {
                name: 'SGBCI - Agence Cocody',
                address: 'Boulevard de France, Cocody',
                gab: 'available',
                lastUpdate: '2025-07-19T14:30:00',
                updatedBy: 'Admin'
            },
            {
                name: 'BICICI - Riviera',
                address: 'Riviera Golf, Cocody',
                gab: 'available',
                lastUpdate: '2025-07-18T09:15:00',
                updatedBy: 'Marie Kouassi'
            },
            {
                name: 'Ecobank - Cocody',
                address: 'Avenue Jean Mermoz, Cocody',
                gab: 'unknown',
                lastUpdate: null,
                updatedBy: null
            }
        ],
        'Plateau': [
            {
                name: 'BACI - Siège',
                address: 'Avenue Houphouët Boigny, Plateau',
                gab: 'available',
                lastUpdate: '2025-07-20T08:45:00',
                updatedBy: 'Jean Diallo'
            },
            {
                name: 'UBA - Plateau',
                address: 'Immeuble Alpha 2000, Plateau',
                gab: 'unavailable',
                lastUpdate: '2025-07-19T16:20:00',
                updatedBy: 'Fatou Traoré'
            },
            {
                name: 'BNI - Agence principale',
                address: 'Boulevard de la République, Plateau',
                gab: 'available',
                lastUpdate: '2025-07-17T11:30:00',
                updatedBy: 'Admin'
            }
        ],
        'Yopougon': [
            {
                name: 'Coris Bank - Yopougon',
                address: 'Carrefour Siporex, Yopougon',
                gab: 'available',
                lastUpdate: '2025-07-19T13:15:00',
                updatedBy: 'Koffi Yao'
            },
            {
                name: 'NSIA Banque - Yopougon',
                address: 'Marché de Yopougon, Yopougon',
                gab: 'unknown',
                lastUpdate: null,
                updatedBy: null
            }
        ],
        'Marcory': [
            {
                name: 'BICICI - Marcory',
                address: 'Zone 4C, Marcory',
                gab: 'available',
                lastUpdate: '2025-07-18T11:20:00',
                updatedBy: 'Admin'
            }
        ]
    },
    'Bouaké': {
        'Centre-ville': [
            {
                name: 'SGBCI - Bouaké',
                address: 'Avenue Gbon Coulibaly, Centre-ville',
                gab: 'available',
                lastUpdate: '2025-07-18T15:45:00',
                updatedBy: 'Aminata Ouattara'
            },
            {
                name: 'BICICI - Bouaké',
                address: 'Rue du Commerce, Centre-ville',
                gab: 'unavailable',
                lastUpdate: '2025-07-19T10:30:00',
                updatedBy: 'Ibrahim Sanogo'
            }
        ],
        'Gonfreville': [
            {
                name: 'Ecobank - Gonfreville',
                address: 'Quartier Gonfreville, Bouaké',
                gab: 'unknown',
                lastUpdate: null,
                updatedBy: null
            }
        ]
    },
    'Yamoussoukro': {
        'Centre-ville': [
            {
                name: 'BACI - Yamoussoukro',
                address: 'Boulevard Mamadou Konaté, Centre-ville',
                gab: 'available',
                lastUpdate: '2025-07-16T12:00:00',
                updatedBy: 'Admin'
            },
            {
                name: 'Ecobank - Yamoussoukro',
                address: 'Quartier Administratif, Centre-ville',
                gab: 'unknown',
                lastUpdate: null,
                updatedBy: null
            }
        ],
        'Habitat': [
            {
                name: 'UBA - Habitat',
                address: 'Quartier Habitat, Yamoussoukro',
                gab: 'available',
                lastUpdate: '2025-07-15T14:20:00',
                updatedBy: 'Admin'
            }
        ]
    },
    'San-Pédro': {
        'Centre-ville': [
            {
                name: 'SGBCI - San-Pédro',
                address: 'Centre-ville, San-Pédro',
                gab: 'available',
                lastUpdate: '2025-07-17T09:30:00',
                updatedBy: 'Admin'
            }
        ]
    },
    'Daloa': {
        'Centre-ville': [
            {
                name: 'BICICI - Daloa',
                address: 'Centre-ville, Daloa',
                gab: 'unavailable',
                lastUpdate: '2025-07-16T16:45:00',
                updatedBy: 'Admin'
            }
        ]
    }
}

export function useData() {
    const [cities, setCities] = useState(initialCities)
    const [banks, setBanks] = useState(initialBanks)

    // Fonction pour ajouter une nouvelle banque
    const addBank = useCallback((city, commune, name, address, gabStatus, user) => {
        // Vérifier si la banque existe déjà
        if (banks[city] && banks[city][commune]) {
            const existingBank = banks[city][commune].find(b =>
                b.name.toLowerCase().trim() === name.toLowerCase().trim()
            )

            if (existingBank) {
                alert('Cette banque existe déjà dans cette commune')
                return false
            }
        }

        setBanks(prevBanks => {
            const newBanks = { ...prevBanks }

            // Créer la structure si elle n'existe pas
            if (!newBanks[city]) newBanks[city] = {}
            if (!newBanks[city][commune]) newBanks[city][commune] = []

            // Créer la nouvelle banque
            const newBank = {
                name: name.trim(),
                address: address.trim(),
                gab: gabStatus,
                lastUpdate: gabStatus !== 'unknown' ? new Date().toISOString() : null,
                updatedBy: gabStatus !== 'unknown' ? user.name : null
            }

            newBanks[city][commune].push(newBank)
            return newBanks
        })

        alert('Banque ajoutée avec succès!')
        return true
    }, [banks])

    // Fonction pour ajouter une nouvelle ville
    const addCity = useCallback((cityName, communes) => {
        if (cities[cityName]) {
            alert('Cette ville existe déjà')
            return false
        }

        // Valider les communes
        const validCommunes = communes.filter(c => c && c.trim().length > 0)
        if (validCommunes.length === 0) {
            alert('Veuillez saisir au moins une commune valide')
            return false
        }

        setCities(prevCities => ({
            ...prevCities,
            [cityName.trim()]: validCommunes.map(c => c.trim())
        }))

        setBanks(prevBanks => ({
            ...prevBanks,
            [cityName.trim()]: {}
        }))

        alert(`Ville "${cityName}" ajoutée avec succès avec ${validCommunes.length} commune(s)!`)
        return true
    }, [cities])

    // Fonction pour ajouter une nouvelle commune
    const addCommune = useCallback((city, communeName) => {
        if (!city || !communeName) {
            alert('Veuillez remplir tous les champs')
            return false
        }

        const trimmedCommune = communeName.trim()

        if (cities[city]?.includes(trimmedCommune)) {
            alert('Cette commune existe déjà dans cette ville')
            return false
        }

        setCities(prevCities => ({
            ...prevCities,
            [city]: [...(prevCities[city] || []), trimmedCommune]
        }))

        setBanks(prevBanks => {
            const newBanks = { ...prevBanks }
            if (!newBanks[city]) newBanks[city] = {}
            if (!newBanks[city][trimmedCommune]) newBanks[city][trimmedCommune] = []
            return newBanks
        })

        alert(`Commune "${trimmedCommune}" ajoutée avec succès à ${city}!`)
        return true
    }, [cities])

    // Fonction pour mettre à jour l'état d'un GAB
    const updateGabStatus = useCallback((bankName, status, user, city, commune) => {
        let bankFound = false

        setBanks(prevBanks => {
            const newBanks = { ...prevBanks }

            // Rechercher et mettre à jour la banque
            Object.keys(newBanks).forEach(cityKey => {
                Object.keys(newBanks[cityKey]).forEach(communeKey => {
                    const bankIndex = newBanks[cityKey][communeKey].findIndex(b => b.name === bankName)

                    if (bankIndex !== -1 && (!city || (cityKey === city && communeKey === commune))) {
                        newBanks[cityKey][communeKey][bankIndex] = {
                            ...newBanks[cityKey][communeKey][bankIndex],
                            gab: status,
                            lastUpdate: new Date().toISOString(),
                            updatedBy: user.name
                        }
                        bankFound = true
                    }
                })
            })

            return newBanks
        })

        if (bankFound) {
            const statusText = status === 'available' ? 'Disponible' :
                status === 'unavailable' ? 'Indisponible' : 'Inconnu'
            alert(`État du GAB mis à jour: ${statusText}`)
        } else {
            alert('Banque non trouvée')
        }
    }, [])

    // Fonction pour rechercher des banques par localisation
    const searchBanks = useCallback((city, commune) => {
        if (!city || !commune) return []

        const cityBanks = banks[city]
        if (!cityBanks) return []

        const communeBanks = cityBanks[commune]
        if (!communeBanks) return []

        return communeBanks.map(bank => ({
            ...bank,
            city,
            commune
        }))
    }, [banks])

    // Fonction pour rechercher des banques par nom
    const searchByName = useCallback((searchTerm) => {
        if (!searchTerm || searchTerm.length < 2) return []

        const foundBanks = []
        const lowerSearchTerm = searchTerm.toLowerCase()

        Object.entries(banks).forEach(([cityName, cityBanks]) => {
            Object.entries(cityBanks).forEach(([communeName, communeBanks]) => {
                communeBanks.forEach(bank => {
                    if (bank.name.toLowerCase().includes(lowerSearchTerm)) {
                        foundBanks.push({
                            ...bank,
                            city: cityName,
                            commune: communeName
                        })
                    }
                })
            })
        })

        // Trier les résultats par pertinence (nom exact en premier)
        foundBanks.sort((a, b) => {
            const aExact = a.name.toLowerCase().startsWith(lowerSearchTerm)
            const bExact = b.name.toLowerCase().startsWith(lowerSearchTerm)

            if (aExact && !bExact) return -1
            if (!aExact && bExact) return 1
            return a.name.localeCompare(b.name)
        })

        return foundBanks
    }, [banks])

    // Fonction pour obtenir toutes les banques
    const getAllBanks = useCallback(() => {
        const allBanks = []

        Object.entries(banks).forEach(([cityName, cityBanks]) => {
            Object.entries(cityBanks).forEach(([communeName, communeBanks]) => {
                communeBanks.forEach(bank => {
                    allBanks.push({
                        ...bank,
                        city: cityName,
                        commune: communeName
                    })
                })
            })
        })

        return allBanks
    }, [banks])

    // Fonction pour obtenir les statistiques
    const getStats = useCallback(() => {
        const allBanks = getAllBanks()

        const stats = {
            totalCities: Object.keys(cities).length,
            totalCommunes: Object.values(cities).reduce((total, communes) => total + communes.length, 0),
            totalBanks: allBanks.length,
            availableGab: allBanks.filter(b => b.gab === 'available').length,
            unavailableGab: allBanks.filter(b => b.gab === 'unavailable').length,
            unknownGab: allBanks.filter(b => b.gab === 'unknown').length
        }

        return stats
    }, [cities, getAllBanks])

    // Fonction pour supprimer une ville (utile pour l'administration avancée)
    const deleteCity = useCallback((cityName) => {
        if (!cities[cityName]) {
            alert('Cette ville n\'existe pas')
            return false
        }

        // Compter les banques dans cette ville
        let bankCount = 0
        if (banks[cityName]) {
            Object.values(banks[cityName]).forEach(communeBanks => {
                bankCount += communeBanks.length
            })
        }

        const confirmMessage = bankCount > 0
            ? `Attention! Cette ville contient ${bankCount} banque(s). Voulez-vous vraiment la supprimer?`
            : `Voulez-vous vraiment supprimer la ville "${cityName}"?`

        if (!confirm(confirmMessage)) {
            return false
        }

        setCities(prevCities => {
            const newCities = { ...prevCities }
            delete newCities[cityName]
            return newCities
        })

        setBanks(prevBanks => {
            const newBanks = { ...prevBanks }
            delete newBanks[cityName]
            return newBanks
        })

        alert(`Ville "${cityName}" supprimée avec succès!`)
        return true
    }, [cities, banks])

    // Fonction pour supprimer une commune
    const deleteCommune = useCallback((city, communeName) => {
        if (!cities[city] || !cities[city].includes(communeName)) {
            alert('Cette commune n\'existe pas')
            return false
        }

        // Compter les banques dans cette commune
        const bankCount = banks[city] && banks[city][communeName] ? banks[city][communeName].length : 0

        const confirmMessage = bankCount > 0
            ? `Attention! Cette commune contient ${bankCount} banque(s). Voulez-vous vraiment la supprimer?`
            : `Voulez-vous vraiment supprimer la commune "${communeName}"?`

        if (!confirm(confirmMessage)) {
            return false
        }

        setCities(prevCities => ({
            ...prevCities,
            [city]: prevCities[city].filter(c => c !== communeName)
        }))

        setBanks(prevBanks => {
            const newBanks = { ...prevBanks }
            if (newBanks[city] && newBanks[city][communeName]) {
                delete newBanks[city][communeName]
            }
            return newBanks
        })

        alert(`Commune "${communeName}" supprimée avec succès!`)
        return true
    }, [cities, banks])

    return {
        // États
        cities,
        banks,

        // Fonctions CRUD
        addBank,
        addCity,
        addCommune,
        deleteCity,
        deleteCommune,

        // Fonctions de recherche
        searchBanks,
        searchByName,
        getAllBanks,

        // Fonctions de mise à jour
        updateGabStatus,

        // Utilitaires
        getStats
    }
}