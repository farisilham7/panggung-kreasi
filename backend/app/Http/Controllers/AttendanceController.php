<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Invitation;

class AttendanceController extends Controller
{
    public function register(
        Request $request
    ) {

        $request->validate([

            'barcode' => [
                'required',
                'string'
            ],

            'note' => [
                'nullable',
                'string',
                'max:500',
            ],

        ]);

        $invitation = Invitation::where(
            'barcode',
            $request->barcode
        )->first();

        if (!$invitation) {

            return response()->json([

                'success' => false,

                'message' =>
                    'Undangan tidak ditemukan.'

            ], 404);

        }

        if (
            $invitation->attendance === 'Hadir'
        ) {

            return response()->json([

                'success' => false,

                'message' =>
                    'Undangan sudah melakukan registrasi.'

            ], 409);

        }

        $invitation->attendance = 'Hadir';

        $invitation->registered_at = now();

        if ($request->filled('note')) {
            $invitation->note = $request->note;
        }

        $invitation->save();

        return response()->json([

            'success' => true,

            'message' =>
                'Registrasi berhasil.',

        ]);

    }
}