<?php

namespace App\Http\Controllers;

use App\Models\Reaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ReactionController extends Controller
{
    public function toggle(Request $request)
    {
        $validated = $request->validate([
            'reactionable_id' => 'required|integer',
            'reactionable_type' => 'required|string', // e.g., 'App\Models\Post' or 'App\Models\Page'
            'type' => 'required|string|max:50', // e.g., 'like', 'heart'
        ]);

        $existingReaction = Reaction::where('user_id', Auth::id())
            ->where('reactionable_id', $validated['reactionable_id'])
            ->where('reactionable_type', $validated['reactionable_type'])
            ->first();

        if ($existingReaction) {
            if ($existingReaction->type === $validated['type']) {
                // Remove the reaction if it's the exact same type
                $existingReaction->delete();
                return back()->with('success', 'Reaction removed.');
            } else {
                // Switch the reaction type if it's different
                $existingReaction->update(['type' => $validated['type']]);
                return back()->with('success', 'Reaction updated.');
            }
        } else {
            // Add the reaction
            Reaction::create([
                'user_id' => Auth::id(),
                'reactionable_id' => $validated['reactionable_id'],
                'reactionable_type' => $validated['reactionable_type'],
                'type' => $validated['type'],
            ]);
            return back()->with('success', 'Reaction added.');
        }
    }
}
