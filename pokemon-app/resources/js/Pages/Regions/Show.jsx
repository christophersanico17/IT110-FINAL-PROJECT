import React from 'react'
import AppLayout from '@/Layouts/AppLayout'
import { Link } from '@inertiajs/inertia-react'
import { motion } from 'framer-motion'

const REGION_DESCRIPTIONS = {
    kanto: 'The original region where your journey began. Home to the first generation of Pokémon.',
    johto: 'The central region known for its historical significance and Gold/Silver Pokémon.',
    hoenn: 'A coastal region with diverse environments and many water-type Pokémon.',
    sinnoh: 'A mountainous region in the far north, known for legendary Pokémon.',
    unova: 'An urban region inspired by New York, featuring the next generation of Pokémon.',
    kalos: 'A region inspired by France, known for its beauty and the Mega Evolution mechanic.',
    alola: 'A tropical archipelago with unique regional variants of Pokémon.',
    galar: 'A region inspired by Great Britain, known for the Dynamax phenomenon.',
    paldea: 'The newest region combining past and future, featuring the Terastallization mechanic.',
}

const REGION_EMOJIS = {
    kanto: '🏯',
    johto: '🏮',
    hoenn: '🌊',
    sinnoh: '❄️',
    unova: '🌃',
    kalos: '🗼',
    alola: '🌺',
    galar: '🇬🇧',
    paldea: '🍂',
}

export default function RegionsShow({ region }) {
    const regionName = region?.name || 'Unknown'
    const regionKey = regionName.toLowerCase()
    const description = REGION_DESCRIPTIONS[regionKey] || 'A region in the Pokémon world.'
    const emoji = REGION_EMOJIS[regionKey] || '🗺️'

    if (region?.error) {
        return (
            <AppLayout title="Region Details">
                <div className="card p-8 text-center bg-red-50 border border-red-200">
                    <p className="text-red-600 mb-4">Failed to load region details.</p>
                    <Link href="/regions" className="btn-primary">
                        Back to Regions
                    </Link>
                </div>
            </AppLayout>
        )
    }

    return (
        <AppLayout title={regionName}>
            <div className="space-y-8">
                {/* Region Header */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="card p-8 bg-gradient-to-r from-primary-600 to-secondary-600 text-white"
                >
                    <div className="flex items-center gap-6 mb-4">
                        <span className="text-7xl">{emoji}</span>
                        <div>
                            <h1 className="text-4xl font-bold capitalize mb-2">{regionName}</h1>
                            <p className="text-lg text-white/90">{description}</p>
                        </div>
                    </div>
                </motion.div>

                {/* Region Info Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="grid md:grid-cols-2 gap-6"
                >
                    {region?.main_generation && (
                        <div className="card p-6">
                            <h3 className="text-lg font-bold mb-3">Main Generation</h3>
                            <p className="text-gray-700 capitalize">{region.main_generation.replace('-', ' ')}</p>
                        </div>
                    )}

                    {region?.pokedexes && region.pokedexes.length > 0 && (
                        <div className="card p-6">
                            <h3 className="text-lg font-bold mb-3">Pokédexes ({region.pokedexes.length})</h3>
                            <div className="space-y-2">
                                {region.pokedexes.map((dex) => (
                                    <div
                                        key={dex}
                                        className="bg-primary-50 p-3 rounded capitalize text-sm text-primary-700"
                                    >
                                        {dex.replace(/-/g, ' ')}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>

                {/* Coming Soon Message */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="card p-8 text-center bg-blue-50 border border-blue-200"
                >
                    <p className="text-blue-800 mb-4">
                        Regional Pokémon data is coming soon! More detailed information about native Pokémon
                        will be available in the next update.
                    </p>
                </motion.div>

                {/* Navigation */}
                <div className="flex gap-4">
                    <Link href="/regions" className="btn-outline">
                        ← Back to Regions
                    </Link>
                    <Link href="/discover" className="btn-primary">
                        Discover Pokémon
                    </Link>
                </div>
            </div>
        </AppLayout>
    )
}
