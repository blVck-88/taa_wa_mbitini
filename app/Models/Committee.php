<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Committee extends Model
{
    /** @use HasFactory<\Database\Factories\CommitteeFactory> */
    use HasFactory;

    protected $fillable = ['name', 'description', 'icon', 'contact_email'];

    public function members()
    {
        return $this->hasMany(CommitteeMember::class);
    }
}
