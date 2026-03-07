<?php

namespace App\Http\Controllers;

use App\Models\Currencie;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CurrenciesController extends Controller
{
    public function index(Request $request)
    {
        $currency = Currencie::where('user_id', $request->user()->id)->get();

        return Inertia::render('Dialog/WalletDialog', [
            'currencies' => $currency
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'symbol' => 'required|string',
            'code' => 'required|string|max:255',
        ]);

        Currencie::create([
            'name' => $request->name,
            'symbol' => $request->symbol,
            'code' => $request->code,
            'user_id' => $request->user()->id
        ]);

        return redirect()->back();
    }
}
