import React, { useState } from 'react'
import AppLayout from '@/Layouts/AppLayout'
import { Link } from '@inertiajs/inertia-react'
import { motion } from 'framer-motion'

export default function DiscoverIndex({ pokemon, search: initialSearch, limit, offset }) {
    const [search, setSearch] = useState(initialSearch || '')
    const [isLoading, setIsLoading] = useState(false)

    const handleSearch = (e) => {
        e.preventDefault()
        setIsLoading(true)
        // Navigation would happen via Inertia
    }

    // Filter Pokemon based on search
    const filteredPokemon = search
        ? pokemon.results.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
        : pokemon.results

    return (
        <AppLayout title="Discover Pokémon">
            <div className="space-y-8">
                {/* Search Bar */}
                <form onSubmit={handleSearch} className="card p-6">
                    <div className="flex gap-4">
                        <input
                            type="text"
                            placeholder="Search Pokémon by name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="input-field flex-1"
                        />
                        <button type="submit" className="btn-primary">
                            Search
                        </button>
                    </div>
                </form>

                {/* Results */}
                {pokemon.error ? (
                    <div className="card p-8 text-center bg-red-50 border border-red-200">
                        <p className="text-red-600">Failed to load Pokémon. Please try again later.</p>
                    </div>
                ) : (
                    <>
                        <p className="text-gray-600">
                            Showing {filteredPokemon.length} of {pokemon.count} Pokémon
                        </p>

                        <div className="card-grid">
                            {filteredPokemon.map((p, index) => (
                                <motion.div
                                    key={p.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <Link
                                        href={`/discover/${p.id}`}
                                        className="card p-6 h-full hover:shadow-card-lg transition block"
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-bold text-lg capitalize">{p.name}</h3>
                                            <span className="text-sm bg-primary-100 text-primary-700 px-3 py-1 rounded-full">
                                                #{p.id}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-center">Click to view details</p>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        {filteredPokemon.length === 0 && (
                            <div className="card p-12 text-center">
                                <p className="text-gray-500">No Pokémon found matching "{search}"</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </AppLayout>
    )
}
