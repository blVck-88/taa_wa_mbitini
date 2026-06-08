<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CommitteeMember extends Model
{
    /** @use HasFactory<\Database\Factories\CommitteeMemberFactory> */
    use HasFactory;

    protected $fillable = ['committee_id', 'user_id', 'role', 'is_active'];

    public function committee()
    {
        return $this->belongsTo(Committee::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
