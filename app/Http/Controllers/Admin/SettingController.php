<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingController extends Controller
{
    public function index()
    {
        $setting = Setting::first() ?? Setting::create();

        return Inertia::render('Admin/Settings/Index', [
            'setting' => $setting
        ]);
    }

    public function update(Request $request)
    {
        $setting = Setting::first() ?? Setting::create();

        $validated = $request->validate([
            'site_name' => 'nullable|string|max:255',
            'tagline' => 'nullable|string|max:255',
            'allow_user_posts' => 'boolean',
        ]);

        $setting->update($validated);

        return back()->with('success', 'Settings updated successfully.');
    }
}
