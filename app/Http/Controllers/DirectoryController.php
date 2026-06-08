<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DirectoryController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');

        $usersQuery = User::where('is_public', true)
            ->whereNotNull('village_or_location'); // Basic filter

        if ($search) {
            $usersQuery->where(function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                      ->orWhere('village_or_location', 'like', "%{$search}%")
                      ->orWhere('occupation_or_skills', 'like', "%{$search}%");
            });
        }

        $users = $usersQuery->orderBy('name')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('Public/Directory/Index', [
            'users' => $users,
            'filters' => ['search' => $search],
        ]);
    }
}
