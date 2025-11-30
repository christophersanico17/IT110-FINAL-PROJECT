<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserTeam extends Model
{
    use HasFactory;

    protected $table = 'user_teams';

    protected $fillable = [
        'user_id',
        'pokemon_id',
        'pokemon_name',
        'pokemon_image',
        'position',
        'nickname',
        'notes',
    ];

    protected $casts = [
        'position' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the user that owns this team member
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Scope to get team members in order
     */
    public function scopeOrdered($query)
    {
        return $query->orderBy('position', 'asc');
    }

    /**
     * Scope to get a user's team
     */
    public function scopeForUser($query, $userId)
    {
        return $query->where('user_id', $userId)->ordered();
    }
}
