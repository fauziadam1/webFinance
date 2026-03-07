<?php

namespace App\Http\Controllers;

use App\Models\Wallet;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WalletController extends Controller
{
    public function index(Request $request)
    {
        $wallet = Wallet::where('user_id', $request->user()->id)->get();

        return Inertia::render('wallet', [
            'wallet' => $wallet
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'currencie_id' => 'required|exists:currencies,id'
        ]);

        $wallet = Wallet::create([
            'name' => $request->name,
            'user_id' => $request->user()->id,
            'currencie_id' => $request->currencie_id
        ]);

        return redirect()->back();
    }

    public function delete($id)
    {
        $wallet = Wallet::findOrFail($id);

        $wallet->delete();

        return inertia($wallet);
    }
}
