import React from 'react'
import AppLayout from '@/Layouts/AppLayout'
import { Link } from '@inertiajs/inertia-react'
import { motion } from 'framer-motion'

export default function Dashboard({ team, teamCount, auth }) {
    return (
        <AppLayout title="Dashboard">
            <div className="space-y-8">
                {/* Welcome Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg p-8">
                        <h2 className="text-3xl font-bold mb-2">Welcome back, {auth.user.name}!</h2>
                        <p className="text-primary-100">
                            Your team has {teamCount} Pokémon. Ready to add more?
                        </p>
                    </div>
                </motion.div>

                {/* Team Overview */}
                <div>
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-2xl font-bold">Your Team ({teamCount}/6)</h3>
                        <Link href="/team" className="btn-primary">
                            Manage Team
                        </Link>
                    </div>

                    {team.length > 0 ? (
                        <div className="card-grid">
                            {team.map((member, index) => (
                                <motion.div
                                    key={member.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="card p-6"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="font-bold text-lg">
                                            {member.nickname || member.pokemon_name}
                                        </h4>
                                        <span className="text-xs bg-primary-100 text-primary-700 px-3 py-1 rounded-full">
                                            #{member.position}
                                        </span>
                                    </div>

                                    {member.pokemon_image && (
                                        <img
                                            src={member.pokemon_image}
                                            alt={member.pokemon_name}
                                            className="w-full h-48 object-cover rounded mb-4"
                                        />
                                    )}

                                    <p className="text-gray-600 text-sm mb-4">
                                        {member.notes || 'No notes added'}
                                    </p>

                                    <div className="flex gap-2">
                                        <Link
                                            href={`/team/${member.id}/edit`}
                                            className="flex-1 text-center btn-outline text-sm py-2"
                                        >
                                            Edit
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="card p-12 text-center">
                            <p className="text-gray-500 mb-4">You haven't added any Pokémon to your team yet.</p>
                            <Link href="/discover" className="btn-primary">
                                Discover Pokémon
                            </Link>
                        </div>
                    )}
                </div>

                {/* Quick Links */}
                <div className="grid md:grid-cols-3 gap-6">
                    <Link href="/discover" className="card p-8 hover:shadow-card-lg transition text-center">
                        <div className="text-4xl mb-4">🔍</div>
                        <h3 className="font-bold text-lg mb-2">Discover</h3>
                        <p className="text-gray-600">Browse all Pokémon</p>
                    </Link>

                    <Link href="/evolution" className="card p-8 hover:shadow-card-lg transition text-center">
                        <div className="text-4xl mb-4">🔄</div>
                        <h3 className="font-bold text-lg mb-2">Evolution</h3>
                        <p className="text-gray-600">Track evolution chains</p>
                    </Link>

                    <Link href="/regions" className="card p-8 hover:shadow-card-lg transition text-center">
                        <div className="text-4xl mb-4">🗺️</div>
                        <h3 className="font-bold text-lg mb-2">Regions</h3>
                        <p className="text-gray-600">Explore by region</p>
                    </Link>
                </div>
            </div>
        </AppLayout>
    )
}
