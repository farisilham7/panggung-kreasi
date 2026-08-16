<?php

namespace App\Http\Controllers;

use App\Models\Invitation;

class DashboardController extends Controller
{
    public function stats()
    {
        $total =
            Invitation::count();

        $present =
            Invitation::where(
                "attendance",
                "Hadir"
            )->count();

        $waiting =
            Invitation::where(
                "attendance",
                "Menunggu"
            )->count();

        $percentage =
            $total > 0
                ? round(
                    ($present / $total) * 100
                )
                : 0;

        return response()->json([
            "totalInvitation" => $total,
            "present" => $present,
            "waiting" => $waiting,
            "percentage" => $percentage,
        ]);
    }
}