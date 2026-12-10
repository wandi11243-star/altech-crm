<?php

use App\Http\Controllers\CatalogPageController;
use App\Http\Controllers\CrmDemoController;
use Illuminate\Support\Facades\Route;

if (app()->environment('local', 'testing')) {
    Route::get('/', [CrmDemoController::class, 'show']);
    Route::get('/demo/catalog', CatalogPageController::class);
    Route::get('/demo/catalog/lookup', [CatalogPageController::class, 'lookup']);
    Route::get('/demo', [CrmDemoController::class, 'load']);
    Route::post('/demo/login', [CrmDemoController::class, 'login'])->middleware('throttle:10,1');
    Route::post('/demo/logout', [CrmDemoController::class, 'logout']);
    Route::put('/demo', [CrmDemoController::class, 'save']);
}
