import React from 'react'
import AppLayout from '@/Layouts/AppLayout'
import { Link } from '@inertiajs/inertia-react'
import { motion } from 'framer-motion'

export default function EvolutionShow({ pokemon, evolution }) {
    if (pokemon.error || evolution.error) {
        return (
            <AppLayout title="Evolution Chain">
                <div className="card p-8 text-center bg-red-50 border border-red-200">
                    <p className="text-red-600 mb-4">Failed to load evolution data.</p>
                    <Link href="/evolution" className="btn-primary">
                        Back to Evolution
                    </Link>
                </div>
            </AppLayout>
        )
    }

    return (
        <AppLayout title={`${pokemon.name} Evolution Chain`}>
            <div className="space-y-8">
                {/* Current Pokémon */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="card p-8"
                >
                    <div className="grid md:grid-cols-3 gap-8 items-center">
                        <div>
                            {pokemon.image && (
                                <img
                                    src={pokemon.image}
                                    alt={pokemon.name}
                                    className="w-full h-auto"
                                />
                            )}
                        </div>

                        <div>
                            <h2 className="text-3xl font-bold mb-4 capitalize">{pokemon.name}</h2>
                            <div className="space-y-3">
                                <div>
                                    <label className="label">Height</label>
                                    <p className="text-gray-700">{pokemon.height / 10} m</p>
                                </div>
                                <div>
                                    <label className="label">Weight</label>
                                    <p className="text-gray-700">{pokemon.weight / 10} kg</p>
                                </div>
                                <div>
                                    <label className="label">Types</label>
                                    <div className="flex flex-wrap gap-2">
                                        {pokemon.types?.map((type) => (
                                            <span
                                                key={type}
                                                className="bg-secondary-200 text-secondary-800 px-3 py-1 rounded-full text-sm capitalize"
                                            >
                                                {type}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-4">Abilities</h3>
                            <div className="space-y-2">
                                {pokemon.abilities?.map((ability) => (
                                    <div key={ability} className="bg-gray-50 p-3 rounded capitalize text-sm">
                                        {ability.replace(/-/g, ' ')}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Evolution Chain */}
                {evolution.chain && evolution.chain.length > 1 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="card p-8"
                    >
                        <h3 className="text-2xl font-bold mb-8">Evolution Chain</h3>

                        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
                            {evolution.chain.map((evo, index) => (
                                <div key={evo.id} className="flex items-center gap-4 md:gap-8">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: index * 0.2 }}
                                        className="text-center"
                                    >
                                        <div className="bg-gray-100 rounded-lg p-4 mb-2">
                                            <p className="text-gray-600 text-sm font-medium">Stage {index + 1}</p>
                                        </div>
                                        <Link
                                            href={`/discover/${evo.id}`}
                                            className="inline-block group"
                                        >
                                            <p className="capitalize font-bold text-lg group-hover:text-primary-600 transition">
                                                {evo.name}
                                            </p>
                                            <p className="text-gray-500 text-sm">#{evo.id}</p>
                                        </Link>
                                    </motion.div>

                                    {index < evolution.chain.length - 1 && (
                                        <motion.div
                                            animate={{ x: [0, 10, 0] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="hidden md:block text-3xl text-primary-600 font-bold"
                                        >
                                            →
                                        </motion.div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Stats Comparison */}
                {pokemon.stats && pokemon.stats.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="card p-8"
                    >
                        <h3 className="text-2xl font-bold mb-6">Base Stats</h3>
                        <div className="space-y-4">
                            {pokemon.stats.map((stat) => (
                                <div key={stat.name}>
                                    <div className="flex justify-between mb-2">
                                        <span className="capitalize font-medium">{stat.name}</span>
                                        <span className="text-primary-600 font-bold">{stat.value}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${Math.min((stat.value / 200) * 100, 100)}%` }}
                                            transition={{ duration: 1, delay: 0.4 }}
                                            className="bg-primary-600 h-2 rounded-full"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}

                <div>
                    <Link href="/evolution" className="btn-outline">
                        ← Back to Evolution
                    </Link>
                </div>
            </div>
        </AppLayout>
    )
}
