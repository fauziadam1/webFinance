<?php

namespace App\Http\Controllers;

use App\Models\Currencie;
use Illuminate\Http\Request;

class CurrenciesController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'symbol' => 'required|string',
            'code' => 'required|string|max:255'
        ]);

        Currencie::create([
            'name' => $request->name,
            'symbol' => $request->symbol,
            'code' => $request->code
        ]);

        return redirect()->back();
    }
}
