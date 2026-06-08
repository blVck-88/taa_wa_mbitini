<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BlogController extends Controller
{
    public function index(Request $request)
    {
        $posts = Post::where('status', 'published')
            ->orderBy('published_at', 'desc')
            ->paginate(12);

        return Inertia::render('Public/Blog/Index', [
            'posts' => $posts,
        ]);
    }

    public function show($slug)
    {
        $post = Post::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        // Eager load approved comments and their authors
        $post->load(['comments' => function($query) {
            $query->where('is_approved', true)
                  ->orderBy('created_at', 'desc')
                  ->with('user:id,name');
        }]);

        // Eager load reactions
        $post->load('reactions');

        // We can pass the current user's reaction types for the frontend to highlight buttons
        $userReactions = [];
        if (auth()->check()) {
            $userReactions = $post->reactions->where('user_id', auth()->id())->pluck('type')->toArray();
        }

        return Inertia::render('Public/Blog/Show', [
            'post' => $post,
            'userReactions' => $userReactions,
        ]);
    }
}
