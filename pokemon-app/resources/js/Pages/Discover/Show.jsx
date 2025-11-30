import React, { useState } from 'react'
import AppLayout from '@/Layouts/AppLayout'
import { Link, useForm } from '@inertiajs/inertia-react'
import { motion } from 'framer-motion'

export default function DiscoverShow({ pokemon, auth }) {
    const [showAddForm, setShowAddForm] = useState(false)
    const { data, setData, post, processing, errors, reset } = useForm({
        pokemon_id: pokemon.id,
        pokemon_name: pokemon.name,
        pokemon_image: pokemon.image,
        nickname: '',
        notes: '',
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        post('/team', {
            onSuccess: () => {
                reset()
                setShowAddForm(false)
            },
        })
    }

    if (pokemon.error) {
        return (
            <AppLayout title="Pokémon Details">
                <div className="card p-8 text-center bg-red-50 border border-red-200">
                    <p className="text-red-600 mb-4">Failed to load Pokémon details.</p>
                    <Link href="/discover" className="btn-primary">
                        Back to Discover
                    </Link>
                </div>
            </AppLayout>
        )
    }

    return (
        <AppLayout title={pokemon.name}>
            <div className="grid md:grid-cols-3 gap-8">
                {/* Pokemon Image and Basic Info */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="md:col-span-1"
                >
                    <div className="card p-6 sticky top-24">
                        {pokemon.image && (
                            <img
                                src={pokemon.image}
                                alt={pokemon.name}
                                className="w-full h-auto mb-6"
                            />
                        )}

                        <div className="space-y-4">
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
                                            className="bg-secondary-200 text-secondary-800 px-3 py-1 rounded-full text-sm font-medium capitalize"
                                        >
                                            {type}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {auth?.user && (
                                <button
                                    onClick={() => setShowAddForm(!showAddForm)}
                                    className="btn-primary w-full"
                                >
                                    {showAddForm ? 'Cancel' : 'Add to Team'}
                                </button>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Detailed Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="md:col-span-2 space-y-6"
                >
                    {/* Abilities */}
                    <div className="card p-6">
                        <h3 className="text-2xl font-bold mb-4">Abilities</h3>
                        <div className="space-y-2">
                            {pokemon.abilities?.length > 0 ? (
                                pokemon.abilities.map((ability) => (
                                    <div key={ability} className="bg-gray-50 p-3 rounded capitalize">
                                        {ability.replace(/-/g, ' ')}
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-500">No abilities found</p>
                            )}
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="card p-6">
                        <h3 className="text-2xl font-bold mb-4">Stats</h3>
                        <div className="space-y-4">
                            {pokemon.stats?.map((stat) => (
                                <div key={stat.name}>
                                    <div className="flex justify-between mb-2">
                                        <span className="capitalize font-medium">{stat.name}</span>
                                        <span className="text-primary-600 font-bold">{stat.value}</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                                            style={{
                                                width: `${Math.min((stat.value / 200) * 100, 100)}%`,
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Add to Team Form */}
                    {showAddForm && auth?.user && (
                        <motion.form
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            onSubmit={handleSubmit}
                            className="card p-6 border-2 border-primary-600"
                        >
                            <h3 className="text-2xl font-bold mb-6">Add to Your Team</h3>

                            <div className="space-y-4">
                                <div className="form-group">
                                    <label className="label">Nickname (optional)</label>
                                    <input
                                        type="text"
                                        value={data.nickname}
                                        onChange={(e) => setData('nickname', e.target.value)}
                                        placeholder={pokemon.name}
                                        className="input-field"
                                    />
                                    {errors.nickname && (
                                        <p className="text-red-600 text-sm mt-1">{errors.nickname}</p>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label className="label">Notes (optional)</label>
                                    <textarea
                                        value={data.notes}
                                        onChange={(e) => setData('notes', e.target.value)}
                                        placeholder="Add notes about this Pokémon..."
                                        className="input-field"
                                        rows="4"
                                    />
                                    {errors.notes && (
                                        <p className="text-red-600 text-sm mt-1">{errors.notes}</p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="btn-primary w-full"
                                >
                                    {processing ? 'Adding...' : 'Add to Team'}
                                </button>
                            </div>
                        </motion.form>
                    )}
                </motion.div>
            </div>

            <div className="mt-8">
                <Link href="/discover" className="btn-outline">
                    ← Back to Discover
                </Link>
            </div>
        </AppLayout>
    )
}
