import React, { useState } from 'react'
import AppLayout from '@/Layouts/AppLayout'
import { Link } from '@inertiajs/inertia-react'
import { motion } from 'framer-motion'

export default function EvolutionIndex({ pokemon }) {
    const [search, setSearch] = useState('')

    const filteredPokemon = search
        ? pokemon.results.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
        : pokemon.results

    return (
        <AppLayout title="Evolution Chains">
            <div className="space-y-8">
                {/* Search Bar */}
                <div className="card p-6">
                    <div className="flex gap-4">
                        <input
                            type="text"
                            placeholder="Search Pokémon to view evolution..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="input-field flex-1"
                        />
                    </div>
                </div>

                {/* Info Box */}
                <div className="card p-6 bg-blue-50 border border-blue-200">
                    <p className="text-blue-800">
                        Click on any Pokémon to view its complete evolution chain and family tree.
                    </p>
                </div>

                {/* Pokemon Grid */}
                <div className="card-grid">
                    {filteredPokemon.map((p, index) => (
                        <motion.div
                            key={p.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Link
                                href={`/evolution/${p.id}`}
                                className="card p-6 h-full hover:shadow-card-lg hover:border-primary-300 border-2 border-transparent transition block group"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-bold text-lg capitalize group-hover:text-primary-600 transition">
                                        {p.name}
                                    </h3>
                                    <span className="text-sm bg-secondary-100 text-secondary-700 px-3 py-1 rounded-full">
                                        #{p.id}
                                    </span>
                                </div>
                                <p className="text-gray-600 text-center group-hover:text-primary-600 transition">
                                    View evolution chain →
                                </p>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {filteredPokemon.length === 0 && (
                    <div className="card p-12 text-center">
                        <p className="text-gray-500">
                            No Pokémon found matching "{search}"
                        </p>
                    </div>
                )}
            </div>
        </AppLayout>
    )
}
