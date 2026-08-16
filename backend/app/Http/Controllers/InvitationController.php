<?php

namespace App\Http\Controllers;

use App\Models\Invitation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use SimpleSoftwareIO\QrCode\Facades\QrCode;
use App\Http\Resources\InvitationResource;

class InvitationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return InvitationResource::collection(

            Invitation::with(

                'student.guardian'

            )->latest()->get()

        );
    }

    /**
     * Store a newly created resource.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([

            'student_id' => [

                'required',

                'exists:students,id',

            ],

        ]);

        /*
        |--------------------------------------------------------------------------
        | Generate Token
        |--------------------------------------------------------------------------
        */

        $lastInvitation = Invitation::latest('id')->first();

        $nextNumber = $lastInvitation
            ? $lastInvitation->id + 1
            : 1;

        $token =
            'PK-' .
            date('Y') .
            '-' .
            str_pad(
                $nextNumber,
                4,
                '0',
                STR_PAD_LEFT
            );

        /*
        |--------------------------------------------------------------------------
        | Barcode
        |--------------------------------------------------------------------------
        */

        $barcode = $token;

        /*
        |--------------------------------------------------------------------------
        | Generate QR
        |--------------------------------------------------------------------------
        */

        $filename = $token . '.svg';

        $path =
            'qrcodes/' .
            $filename;

        $svg = QrCode::format('svg')
            ->size(350)
            ->margin(2)
            ->generate($barcode);

        Storage::disk('public')->put(
            $path,
            $svg
        );

        /*
        |--------------------------------------------------------------------------
        | Save
        |--------------------------------------------------------------------------
        */

        $invitation = Invitation::create([

            'student_id' =>
                $validated['student_id'],

            'token' =>
                $token,

            'barcode' =>
                $barcode,

            'qr_code' =>
                Storage::url($path),

            'attendance' =>
                'Menunggu',

            'registered_at' =>
                null,

            'note' =>
                null,

        ]);

        return response()->json([

            'data' => new InvitationResource(

                $invitation->load(

                    'student.guardian'

                )

            ),

        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Invitation $invitation)
    {
        return response()->json([

            'data' => new InvitationResource(

                $invitation->load(

                    'student.guardian'

                )

            ),

        ]);
    }

    /**
     * Update
     */
    public function update(
        Request $request,
        Invitation $invitation
    ) {

        $validated = $request->validate([

            'student_id' => [

                'required',

                'exists:students,id',

            ],

        ]);

        $invitation->update([

            'student_id' =>
                $validated['student_id'],

        ]);

        return response()->json([

            'data' => new InvitationResource(

                $invitation->fresh()->load(

                    'student.guardian'

                )

            ),

        ]);
    }

    /**
     * Delete
     */
    public function destroy(
        Invitation $invitation
    ) {

        if (
            $invitation->qr_code
        ) {

            $path = str_replace(

                '/storage/',

                '',

                $invitation->qr_code

            );

            Storage::disk('public')
                ->delete($path);
        }

        $invitation->delete();

        return response()->json([

            'success' => true,

            'message' =>
                'Invitation deleted successfully.',

        ]);
    }

    /**
     * Scan Barcode
     */
    public function findByBarcode(
        string $barcode
    ) {

        $invitation = Invitation::with(

            'student.guardian'

        )->where(

            'barcode',

            $barcode

        )->first();

        if (!$invitation) {

            return response()->json([

                'message' =>
                    'Invitation not found.'

            ], 404);
        }

        return new InvitationResource(

            $invitation

        );
    }
}