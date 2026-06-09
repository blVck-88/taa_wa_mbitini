<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Setting;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Auth;

class BlogController extends Controller
{
    public function index(Request $request)
    {
        $posts = Post::where('status', 'published')
            ->orderBy('published_at', 'desc')
            ->paginate(12);

        $setting = Setting::first();
        $allowUserPosts = $setting ? $setting->allow_user_posts : false;

        return Inertia::render('Public/Blog/Index', [
            'posts' => $posts,
            'allowUserPosts' => $allowUserPosts,
        ]);
    }

    public function create()
    {
        $setting = Setting::first();
        if (!$setting || !$setting->allow_user_posts) {
            abort(403, 'User posts are currently disabled.');
        }

        return Inertia::render('Public/Blog/Create');
    }

    public function store(Request $request)
    {
        $setting = Setting::first();
        if (!$setting || !$setting->allow_user_posts) {
            abort(403, 'User posts are currently disabled.');
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'nullable|string',
            'content' => 'required|string',
            // Image handling could be added here if needed, keeping it simple for now
        ]);

        $post = Post::create([
            'title' => $validated['title'],
            'slug' => Str::slug($validated['title']) . '-' . uniqid(),
            'excerpt' => $validated['excerpt'],
            'content' => $validated['content'],
            'author_id' => Auth::id(),
            'status' => 'published', // Published immediately per user request
            'published_at' => now(),
            'allow_comments' => true,
            'allow_reactions' => true,
        ]);

        return redirect()->route('blog.show', $post->slug)->with('success', 'Your post has been published successfully!');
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
