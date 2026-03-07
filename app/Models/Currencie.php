<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Currencie extends Model
{
    protected $fillable = [
        'name',
        'symbol',
        'code',
        'user_id'
    ];

    public function wallet()
    {
        return $this->belongsTo(Wallet::class);
    }
}
