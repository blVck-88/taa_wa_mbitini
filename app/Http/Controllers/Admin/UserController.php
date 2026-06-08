<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $users = User::orderBy('name')->paginate(15);

        return Inertia::render('Admin/Users/Index', [
            'users' => $users,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Users/Form');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'phone_number' => 'nullable|string|max:20',
            'village_or_location' => 'nullable|string|max:255',
            'occupation_or_skills' => 'nullable|string|max:255',
            'bio' => 'nullable|string',
            'is_public' => 'boolean',
        ]);

        $validated['password'] = bcrypt('password'); // Default password for admin-created users

        User::create($validated);

        return redirect()->route('admin.users.index')->with('success', 'Member added successfully.');
    }

    public function edit(User $user)
    {
        return Inertia::render('Admin/Users/Form', [
            'member' => $user, // Avoid conflicts with global auth.user in props
        ]);
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users')->ignore($user->id)],
            'phone_number' => 'nullable|string|max:20',
            'village_or_location' => 'nullable|string|max:255',
            'occupation_or_skills' => 'nullable|string|max:255',
            'bio' => 'nullable|string',
            'is_public' => 'boolean',
        ]);

        $user->update($validated);

        return redirect()->route('admin.users.index')->with('success', 'Member updated successfully.');
    }

    public function destroy(User $user)
    {
        if ($user->id === auth()->id()) {
            return back()->with('error', 'You cannot delete your own account.');
        }

        $user->delete();
        return redirect()->route('admin.users.index')->with('success', 'Member deleted successfully.');
    }
}
