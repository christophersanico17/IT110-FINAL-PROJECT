<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Fortify\TwoFactorAuthenticatable;
use Laravel\Jetstream\HasProfilePhoto;
use Laravel\Jetstream\HasTeams;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;
    use HasFactory;
    use HasProfilePhoto;
    use HasTeams;
    use Notifiable;
    use TwoFactorAuthenticatable;

    /**
     * The attributes that are mass assignable.
     *
     * @var string[]
     */
    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array
     */
    protected $hidden = [
        'password',
        'remember_token',
        'two_factor_recovery_codes',
        'two_factor_secret',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    /**
     * The accessors to append to the model's array form.
     *
     * @var array
     */
    protected $appends = [
        'profile_photo_url',
    ];

    /**
     * Get the user's Pokemon team
     */
    public function team()
    {
        return $this->hasMany(UserTeam::class)->ordered();
    }

    /**
     * Get the user's complete team
     */
    public function getTeam()
    {
        return $this->team()->get();
    }

    /**
     * Add Pokemon to team
     */
    public function addToTeam($pokemonId, $pokemonName, $pokemonImage, $nickname = null, $notes = null)
    {
        $position = $this->team()->max('position') + 1;

        return $this->team()->create([
            'pokemon_id' => $pokemonId,
            'pokemon_name' => $pokemonName,
            'pokemon_image' => $pokemonImage,
            'position' => $position,
            'nickname' => $nickname,
            'notes' => $notes,
        ]);
    }
}
