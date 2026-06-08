<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Page;
use App\Models\PageSection;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;

class PageController extends Controller
{
    public function index(Request $request)
    {
        $query = Page::query();

        if ($request->has('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        $pages = $query->orderBy('created_at', 'desc')->paginate(10)->withQueryString();

        return Inertia::render('Admin/Pages/Index', [
            'pages' => $pages,
            'filters' => $request->only('search')
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/PageBuilder', [
            'page' => [
                'title' => 'New Page',
                'slug' => '',
                'is_published' => false,
                'allow_comments' => true,
                'allow_reactions' => true,
                'sections' => []
            ]
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'is_published' => 'boolean',
            'allow_comments' => 'boolean',
            'allow_reactions' => 'boolean',
            'sections' => 'array'
        ]);

        $validated['slug'] = Str::slug($validated['title']);

        DB::transaction(function () use ($validated, $request) {
            $page = Page::create([
                'title' => $validated['title'],
                'slug' => $validated['slug'],
                'is_published' => $validated['is_published'] ?? false,
                'allow_comments' => $validated['allow_comments'] ?? true,
                'allow_reactions' => $validated['allow_reactions'] ?? true,
            ]);

            if (isset($validated['sections'])) {
                foreach ($validated['sections'] as $index => $section) {
                    PageSection::create([
                        'page_id' => $page->id,
                        'section_type' => $section['section_type'],
                        'sort_order' => $index,
                        'settings_json' => $section['settings_json'] ?? []
                    ]);
                }
            }
        });

        return redirect()->route('admin.pages.index')->with('success', 'Page created successfully.');
    }

    public function edit(Page $page)
    {
        $page->load(['sections' => function($query) {
            $query->orderBy('sort_order');
        }]);

        return Inertia::render('Admin/PageBuilder', [
            'page' => $page
        ]);
    }

    public function update(Request $request, Page $page)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'is_published' => 'boolean',
            'allow_comments' => 'boolean',
            'allow_reactions' => 'boolean',
            'sections' => 'array'
        ]);

        $validated['slug'] = Str::slug($validated['title']);

        DB::transaction(function () use ($validated, $page) {
            $page->update([
                'title' => $validated['title'],
                'slug' => $validated['slug'],
                'is_published' => $validated['is_published'] ?? false,
                'allow_comments' => $validated['allow_comments'] ?? true,
                'allow_reactions' => $validated['allow_reactions'] ?? true,
            ]);

            // Simple replace-all strategy for sections
            $page->sections()->delete();

            if (isset($validated['sections'])) {
                foreach ($validated['sections'] as $index => $section) {
                    PageSection::create([
                        'page_id' => $page->id,
                        'section_type' => $section['section_type'],
                        'sort_order' => $index,
                        'settings_json' => $section['settings_json'] ?? []
                    ]);
                }
            }
        });

        return redirect()->route('admin.pages.index')->with('success', 'Page updated successfully.');
    }

    public function destroy(Page $page)
    {
        $page->delete();
        return redirect()->route('admin.pages.index')->with('success', 'Page deleted successfully.');
    }
}
