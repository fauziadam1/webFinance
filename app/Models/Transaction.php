<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    protected $fillable = [
        'amount',
        'note',
        'user_id',
        'category_id',
        'wallet_id',
    ];

    public function category()
    {
        return $this->hasMany(Category::class);
    }

    public function wallet()
    {
        return $this->hasMany(Wallet::class);
    }
}
