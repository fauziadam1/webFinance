<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Wallet extends Model
{
    protected $fillable = [
        'name',
        'user_id',
        'currencie_id',
    ];

    public function currencie()
    {
        return $this->hasMany(Currencie::class);
    }

    public function transaction()
    {
        return $this->belongsTo(Transaction::class);
    }
}
