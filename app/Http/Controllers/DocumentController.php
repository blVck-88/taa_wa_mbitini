<?php

namespace App\Http\Controllers;

use App\Models\Document;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DocumentController extends Controller
{
    public function index(Request $request)
    {
        $documents = Document::orderBy('created_at', 'desc')->paginate(20);

        return Inertia::render('Public/Documents/Index', [
            'documents' => $documents,
        ]);
    }
}
