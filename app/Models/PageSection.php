<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PageSection extends Model
{
    protected $fillable = [
        'page_id',
        'section_type',
        'sort_order',
        'settings_json',
    ];

    protected $casts = [
        'settings_json' => 'array',
    ];

    public function page()
    {
        return $this->belongsTo(Page::class);
    }
}
