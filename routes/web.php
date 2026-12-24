<?php

use App\Http\Controllers\AccessController;
use App\Http\Controllers\AlertController;
use App\Http\Controllers\AnalysisController;
use App\Http\Controllers\CatalogPageController;
use App\Http\Controllers\CrmDemoController;
use App\Http\Controllers\CustomerPageController;
use App\Http\Controllers\FinancePageController;
use App\Http\Controllers\FollowUpController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\OrderPageController;
use App\Http\Controllers\PasswordController;
use App\Http\Controllers\RecordsController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

if (app()->environment('local', 'testing') || config('app.crm_enabled')) {
    Route::get('/', [CrmDemoController::class, 'show']);
    Route::get('/demo/customers', CustomerPageController::class);
    Route::get('/demo/orders', OrderPageController::class);
    Route::get('/demo/invoices', [FinancePageController::class, 'invoices']);
    Route::get('/demo/payments', [FinancePageController::class, 'payments']);
    // Awalan di throttle memisahkan hitungannya dari rute lain milik pengguna yang sama.
    Route::get('/demo/followups', [FollowUpController::class, 'index']);
    Route::post('/demo/followups', [FollowUpController::class, 'store'])->middleware('throttle:60,1,followup');
    Route::get('/demo/followups/{cust}', [FollowUpController::class, 'show']);
    Route::put('/demo/followups/{cust}/tier', [FollowUpController::class, 'tier']);
    Route::get('/demo/notifications', [NotificationController::class, 'index']);
    Route::post('/demo/notifications/read', [NotificationController::class, 'read']);
    Route::get('/demo/alerts', AlertController::class);
    Route::get('/demo/access', [AccessController::class, 'show']);
    Route::put('/demo/access', [AccessController::class, 'update']);
    Route::get('/demo/records', RecordsController::class);
    Route::get('/demo/dashboard',[ReportController::class, 'dashboard']);
    Route::get('/demo/reports/finance', [ReportController::class, 'finance']);
    Route::get('/demo/reports/omzet', [ReportController::class, 'omzet']);
    Route::get('/demo/reports/sales-performance', [AnalysisController::class, 'performance']);
    Route::get('/demo/reports/analysis', [AnalysisController::class, 'analysis']);
    Route::get('/demo/catalog', CatalogPageController::class);
    Route::get('/demo/catalog/lookup', [CatalogPageController::class, 'lookup']);
    Route::get('/demo', [CrmDemoController::class, 'load']);
    Route::post('/demo/login', [CrmDemoController::class, 'login'])->middleware('throttle:10,1');
    Route::post('/demo/password', [PasswordController::class, 'updateOwn'])->middleware('throttle:6,1');
    Route::post('/demo/users', [UserController::class, 'store'])->middleware('throttle:6,1,add-user');
    Route::put('/demo/users/{crmId}/status', [UserController::class, 'status'])->middleware('throttle:10,1,user-status');
    Route::delete('/demo/users/{crmId}', [UserController::class, 'destroy'])->middleware('throttle:6,1,delete-user');
    Route::post('/demo/users/{crmId}/password', [PasswordController::class, 'resetUser'])->middleware('throttle:6,1,reset-password');
    Route::post('/demo/logout', [CrmDemoController::class, 'logout']);
    Route::put('/demo', [CrmDemoController::class, 'save']);
}
