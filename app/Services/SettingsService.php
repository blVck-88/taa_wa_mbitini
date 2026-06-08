<?php

namespace App\Services;

use App\Models\Setting;
use Illuminate\Support\Facades\Cache;

class SettingsService
{
    /**
     * Get all settings as an array.
     * Caches the result for 24 hours.
     */
    public function getSettings(): array
    {
        return Cache::remember('global_settings', now()->addHours(24), function () {
            $settings = Setting::first();
            return $settings ? $settings->toArray() : [];
        });
    }

    /**
     * Clear the settings cache.
     * Call this whenever settings are updated.
     */
    public function clearCache(): void
    {
        Cache::forget('global_settings');
    }
}
