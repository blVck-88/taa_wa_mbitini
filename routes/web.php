<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware('auth')->group(function () {
    Route::get('/admin/dashboard', function () {
        return Inertia::render('Dashboard');
    })->middleware(['verified'])->name('dashboard');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Interactive Engagement
    Route::post('/comments', [\App\Http\Controllers\CommentController::class, 'store'])->name('comments.store');
    Route::delete('/comments/{comment}', [\App\Http\Controllers\CommentController::class, 'destroy'])->name('comments.destroy');
    Route::post('/reactions', [\App\Http\Controllers\ReactionController::class, 'toggle'])->name('reactions.toggle');

    // Secure Member Directory
    Route::get('/directory', [\App\Http\Controllers\DirectoryController::class, 'index'])->name('directory.index');

    // User Blog Creation
    Route::get('/blog/create', [\App\Http\Controllers\BlogController::class, 'create'])->name('blog.create');
    Route::post('/blog', [\App\Http\Controllers\BlogController::class, 'store'])->name('blog.store');
});

// Community Features Public Routes
Route::get('/committees', [\App\Http\Controllers\CommitteeController::class, 'index'])->name('committees.index');
Route::get('/blog', [\App\Http\Controllers\BlogController::class, 'index'])->name('blog.index');
Route::get('/blog/{slug}', [\App\Http\Controllers\BlogController::class, 'show'])->name('blog.show');
Route::get('/events', [\App\Http\Controllers\EventController::class, 'index'])->name('events.index');
Route::get('/documents', [\App\Http\Controllers\DocumentController::class, 'index'])->name('documents.index');
Route::get('/announcements', [\App\Http\Controllers\AnnouncementController::class, 'index'])->name('announcements.index');

// Admin Routes
Route::prefix('admin')->middleware(['auth', 'verified'])->name('admin.')->group(function () {
    Route::get('/', function () {
        return redirect()->route('dashboard');
    });
    Route::get('/settings', [\App\Http\Controllers\Admin\SettingController::class, 'index'])->name('settings.index');
    Route::post('/settings', [\App\Http\Controllers\Admin\SettingController::class, 'update'])->name('settings.update');
    Route::resource('users', \App\Http\Controllers\Admin\UserController::class);
    Route::resource('committees', \App\Http\Controllers\Admin\CommitteeController::class);
    Route::resource('posts', \App\Http\Controllers\Admin\PostController::class);
    Route::resource('events', \App\Http\Controllers\Admin\EventController::class);
    Route::resource('documents', \App\Http\Controllers\Admin\DocumentController::class);
    Route::resource('pages', \App\Http\Controllers\Admin\PageController::class);
    Route::resource('announcements', \App\Http\Controllers\Admin\AnnouncementController::class);
});

require __DIR__.'/auth.php';

// CMS Catch-all Route (Must be at the very bottom)
Route::get('/{slug}', [\App\Http\Controllers\PageController::class, 'show'])->name('page.show');
