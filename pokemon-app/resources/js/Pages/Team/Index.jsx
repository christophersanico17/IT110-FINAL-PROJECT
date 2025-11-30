import React from 'react'
import AppLayout from '@/Layouts/AppLayout'
import { Link, useForm } from '@inertiajs/inertia-react'
import { motion } from 'framer-motion'

export default function TeamIndex({ team = [], maxTeamSize = 6 }) {
    const { delete: destroy } = useForm()

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to remove this Pokémon from your team?')) {
            destroy(`/team/${id}`)
        }
    }

    const isFull = team.length >= maxTeamSize

    return (
        <AppLayout title="My Team">
            <div className="space-y-8">
                {/* Team Status */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="card p-6 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
                        <div className="flex justify-between items-center">
                            <div>
                                <h2 className="text-3xl font-bold">Your Team</h2>
                                <p className="text-primary-100 mt-2">
                                    {team.length} of {maxTeamSize} slots filled
                                </p>
                            </div>
                            {!isFull && (
                                <Link href="/discover" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                                    + Add Pokémon
                                </Link>
                            )}
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-6 bg-primary-500 rounded-full h-3">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(team.length / maxTeamSize) * 100}%` }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="bg-white h-3 rounded-full"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Team Members */}
                {team.length > 0 ? (
                    <div className="space-y-4">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="card p-6 hover:shadow-card-lg transition"
                            >
                                <div className="grid md:grid-cols-5 gap-6 items-center">
                                    {/* Position */}
                                    <div className="text-center">
                                        <div className="text-4xl font-bold text-primary-600 mb-2">
                                            #{member.position}
                                        </div>
                                        <p className="text-gray-600 text-sm">Position</p>
                                    </div>

                                    {/* Image */}
                                    <div className="text-center">
                                        {member.pokemon_image && (
                                            <img
                                                src={member.pokemon_image}
                                                alt={member.pokemon_name}
                                                className="w-24 h-24 mx-auto object-cover"
                                            />
                                        )}
                                    </div>

                                    {/* Info */}
                                    <div>
                                        <h3 className="text-xl font-bold capitalize mb-2">
                                            {member.nickname || member.pokemon_name}
                                        </h3>
                                        <p className="text-gray-600 text-sm">
                                            {member.pokemon_name}
                                        </p>
                                        {member.notes && (
                                            <p className="text-gray-500 text-sm mt-2 italic">
                                                "{member.notes}"
                                            </p>
                                        )}
                                    </div>

                                    {/* Created Date */}
                                    <div>
                                        <p className="text-gray-600 text-sm">
                                            Joined {new Date(member.created_at).toLocaleDateString()}
                                        </p>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2">
                                        <Link
                                            href={`/team/${member.id}/edit`}
                                            className="flex-1 btn-outline text-center py-2"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(member.id)}
                                            className="flex-1 btn-outline text-center py-2 text-red-600 border-red-300 hover:bg-red-50"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="card p-12 text-center"
                    >
                        <div className="text-6xl mb-4">🎮</div>
                        <h3 className="text-2xl font-bold mb-3">Your team is empty!</h3>
                        <p className="text-gray-600 mb-6">
                            Start building your dream team by discovering and adding Pokémon.
                        </p>
                        <Link href="/discover" className="btn-primary inline-block">
                            Discover Pokémon
                        </Link>
                    </motion.div>
                )}

                {/* Quick Stats */}
                {team.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="grid md:grid-cols-3 gap-6"
                    >
                        <div className="card p-6 text-center">
                            <div className="text-3xl font-bold text-primary-600 mb-2">
                                {team.length}
                            </div>
                            <p className="text-gray-600">Team Members</p>
                        </div>

                        <div className="card p-6 text-center">
                            <div className="text-3xl font-bold text-secondary-600 mb-2">
                                {team.filter(m => m.nickname).length}
                            </div>
                            <p className="text-gray-600">With Nicknames</p>
                        </div>

                        <div className="card p-6 text-center">
                            <div className="text-3xl font-bold text-green-600 mb-2">
                                {team.filter(m => m.notes).length}
                            </div>
                            <p className="text-gray-600">With Notes</p>
                        </div>
                    </motion.div>
                )}
            </div>
        </AppLayout>
    )
}
