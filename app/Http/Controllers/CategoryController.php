<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CategoryController extends Controller
{
    public function index(Request $request)
    {
        $category = Category::where('user_id', $request->user()->id)->get();

        return Inertia::render('category', [
            'category' => $category
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'icon' => 'required|string',
            'type' => 'required|in:Expense,Income'
        ]);

        Category::create([
            'name' => $request->name,
            'icon' => $request->icon,
            'type' => $request->type,
            'user_id' => $request->user()->id
        ]);

        return redirect()->back();
    }
}
