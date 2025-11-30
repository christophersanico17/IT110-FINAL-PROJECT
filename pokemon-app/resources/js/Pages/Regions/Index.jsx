import React, { useState } from 'react'
import AppLayout from '@/Layouts/AppLayout'
import { Link } from '@inertiajs/inertia-react'
import { motion } from 'framer-motion'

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

export default function RegionsIndex({ regions = [] }) {
    const [search, setSearch] = useState('')

    const filteredRegions = search
        ? regions.filter(r => r.name.toLowerCase().includes(search.toLowerCase()))
        : regions

    return (
        <AppLayout title="Pokémon Regions">
            <div className="space-y-8">
                {/* Info Box */}
                <div className="card p-6 bg-green-50 border border-green-200">
                    <p className="text-green-800">
                        Explore Pokémon by region. Each region has its own unique ecosystem of Pokémon.
                    </p>
                </div>

                {/* Search Bar */}
                <div className="card p-6">
                    <div className="flex gap-4">
                        <input
                            type="text"
                            placeholder="Search regions..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="input-field flex-1"
                        />
                    </div>
                </div>

                {/* Regions Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRegions.length > 0 ? (
                        filteredRegions.map((region, index) => (
                            <motion.div
                                key={region.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Link
                                    href={`/regions/${region.name}`}
                                    className="card p-8 h-full hover:shadow-card-lg border-2 border-transparent hover:border-primary-300 transition block text-center group"
                                >
                                    <div className="text-5xl mb-4">
                                        {REGION_EMOJIS[region.name.toLowerCase()] || '🗺️'}
                                    </div>
                                    <h3 className="text-2xl font-bold capitalize mb-2 group-hover:text-primary-600 transition">
                                        {region.name}
                                    </h3>
                                    <p className="text-gray-600 text-sm">
                                        Explore this region
                                    </p>
                                </Link>
                            </motion.div>
                        ))
                    ) : (
                        <div className="col-span-full card p-12 text-center">
                            <p className="text-gray-500">
                                No regions found matching "{search}"
                            </p>
                        </div>
                    )}
                </div>

                {!filteredRegions.length && regions.length === 0 && (
                    <div className="card p-8 text-center bg-yellow-50 border border-yellow-200">
                        <p className="text-yellow-800 mb-4">Unable to load regions data.</p>
                        <p className="text-sm text-yellow-700">Please try refreshing the page.</p>
                    </div>
                )}
            </div>
        </AppLayout>
    )
}
