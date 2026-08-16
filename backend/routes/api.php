<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\InvitationController;
use App\Http\Controllers\AttendanceController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\GuardianController;
use App\Http\Controllers\StudentController;

Route::get('/health', function () {
    return response()->json([
        'success' => true,
        'message' => 'Backend Connected',
    ]);
});

/*
|--------------------------------------------------------------------------
| Auth (FR-01) — publik
|--------------------------------------------------------------------------
*/
Route::post('/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Semua route di bawah ini WAJIB login (Bearer token dari /login)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    /*
    | Scanner & Attendance
    | Path dibuat khusus (/invitations/scan/{barcode}), TERPISAH dari
    | /invitations/{invitation} bawaan apiResource di bawah — supaya
    | tidak saling menimpa (keduanya sama-sama pola GET /invitations/{x}).
    */
    Route::get('/invitations/scan/{barcode}', [InvitationController::class, 'findByBarcode']);
    Route::post('/attendance/register', [AttendanceController::class, 'register']);

    Route::get('/dashboard', [DashboardController::class, 'stats']);

    /*
    | Resource utama — CRUD standar
    */
    Route::apiResource('invitations', InvitationController::class);
    Route::apiResource('guardians', GuardianController::class);
    Route::apiResource('students', StudentController::class);
});
