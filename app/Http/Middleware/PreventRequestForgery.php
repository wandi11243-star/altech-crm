<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Http\Middleware\PreventRequestForgery as Middleware;

/**
 * Token CSRF dikirim lewat meta tag dan header X-CSRF-TOKEN, jadi cookie XSRF-TOKEN
 * yang bisa dibaca JavaScript tidak diperlukan. Semua cookie tetap HttpOnly.
 */
class PreventRequestForgery extends Middleware
{
    protected $addHttpCookie = false;
}
