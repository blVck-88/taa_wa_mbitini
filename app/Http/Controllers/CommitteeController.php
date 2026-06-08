<?php

namespace App\Http\Controllers;

use App\Models\Committee;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CommitteeController extends Controller
{
    public function index()
    {
        $committees = Committee::with(['members.user:id,name,village_or_location,occupation_or_skills,phone_number'])
            ->orderBy('name')
            ->get();

        return Inertia::render('Public/Committees/Index', [
            'committees' => $committees,
        ]);
    }
}
