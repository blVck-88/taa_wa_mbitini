<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CommentController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'body' => 'required|string|max:1000',
            'commentable_id' => 'required|integer',
            'commentable_type' => 'required|string', // e.g., 'App\Models\Post' or 'App\Models\Page'
        ]);

        Comment::create([
            'user_id' => Auth::id(),
            'commentable_id' => $validated['commentable_id'],
            'commentable_type' => $validated['commentable_type'],
            'body' => $validated['body'],
            'is_approved' => true, // Auto-approve for now
        ]);

        return back()->with('success', 'Comment added successfully.');
    }

    public function destroy(Comment $comment)
    {
        // Allow the user who wrote it, or a Content Manager to delete it
        if ($comment->user_id === Auth::id() || Auth::user()->hasRole('Super Admin') || Auth::user()->hasRole('Content Manager')) {
            $comment->delete();
            return back()->with('success', 'Comment deleted successfully.');
        }

        abort(403, 'Unauthorized action.');
    }
}
