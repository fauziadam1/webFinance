<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'icon' => 'required|string',
            'type' => 'required|in:Expanse,Income'
        ]);

        Category::create([
            'name' => $request->name,
            'icon' => $request->icon,
            'type' => $request->type
        ]);

        return redirect()->back();
    }
}
