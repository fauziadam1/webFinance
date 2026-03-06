<?php

namespace App\Http\Controllers;

use App\Models\Wallet;
use Illuminate\Http\Request;

class WalletController extends Controller
{
    public function index(Request $request)
    {
        $wallet = Wallet::where('user_id', $request->user()->id)->get();

        return inertia($wallet);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'user_id' => 'required|exists:users,id',
            'currencie_id' => 'required|exists:currencies'
        ]);

        $wallet = Wallet::create([
            'name' => $request->name,
            'user_id' => $request->user()->id,
            'currencie_id' => $request->currencie_id
        ]);

        return inertia($wallet);
    }

    public function delete($id)
    {
        $wallet = Wallet::findOrFail($id);

        $wallet->delete();

        return inertia($wallet);
    }
}
