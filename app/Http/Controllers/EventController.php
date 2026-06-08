<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EventController extends Controller
{
    public function index(Request $request)
    {
        $events = Event::where('status', '!=', 'cancelled')
            ->orderBy('event_date', 'asc')
            ->paginate(15);

        return Inertia::render('Public/Events/Index', [
            'events' => $events,
        ]);
    }
}
