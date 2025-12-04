<?php

namespace App\Http\Controllers;

use App\Mail\InvitationMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ConfessionController extends Controller
{
    public function index()
    {
        return \Inertia\Inertia::render('Confession/Index');
    }

    public function sendInvitation(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
        ]);

        Mail::to($request->email)->send(new InvitationMail());

        return response()->json(['message' => 'Invitation sent successfully!']);
    }
}
