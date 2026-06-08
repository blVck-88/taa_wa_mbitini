<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Committee;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CommitteeController extends Controller
{
    public function index(Request $request)
    {
        $committees = Committee::withCount('members')
            ->orderBy('name')
            ->paginate(10);

        return Inertia::render('Admin/Committees/Index', [
            'committees' => $committees,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Committees/Form');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'icon' => 'nullable|string|max:100',
            'contact_email' => 'nullable|email|max:255',
        ]);

        Committee::create($validated);

        return redirect()->route('admin.committees.index')->with('success', 'Committee created successfully.');
    }

    public function edit(Committee $committee)
    {
        $committee->load(['members.user:id,name,email']);
        $availableUsers = User::select('id', 'name', 'email')->get();

        return Inertia::render('Admin/Committees/Form', [
            'committee' => $committee,
            'availableUsers' => $availableUsers,
        ]);
    }

    public function update(Request $request, Committee $committee)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'icon' => 'nullable|string|max:100',
            'contact_email' => 'nullable|email|max:255',
            
            // Member management
            'members' => 'nullable|array',
            'members.*.user_id' => 'required|exists:users,id',
            'members.*.role' => 'required|string|max:50',
        ]);

        $committee->update([
            'name' => $validated['name'],
            'description' => $validated['description'],
            'icon' => $validated['icon'],
            'contact_email' => $validated['contact_email'],
        ]);

        if ($request->has('members')) {
            // Delete existing members not in the new list, or sync.
            // A simpler approach for array inputs: delete all, recreate.
            $committee->members()->delete();
            foreach ($validated['members'] as $member) {
                $committee->members()->create([
                    'user_id' => $member['user_id'],
                    'role' => $member['role'],
                    'is_active' => true,
                ]);
            }
        }

        return redirect()->route('admin.committees.index')->with('success', 'Committee updated successfully.');
    }

    public function destroy(Committee $committee)
    {
        $committee->delete();
        return redirect()->route('admin.committees.index')->with('success', 'Committee deleted successfully.');
    }
}
