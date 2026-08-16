<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class InvitationResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     */
    public function toArray(Request $request): array
    {
        return [

            'id' => (string) $this->id,

            /*
            |--------------------------------------------------------------------------
            | Student
            |--------------------------------------------------------------------------
            */

            'studentId' => (string) $this->student_id,

            'studentName' => optional(
                $this->student
            )->name,

            /*
            |--------------------------------------------------------------------------
            | Guardian
            |--------------------------------------------------------------------------
            */

            'guardianName' => optional(
                optional(
                    $this->student
                )->guardian
            )->name,

            /*
            |--------------------------------------------------------------------------
            | Invitation
            |--------------------------------------------------------------------------
            */

            'token' => $this->token,

            'barcode' => $this->barcode,

            'qrCode' => $this->qr_code,

            'attendance' => $this->attendance,

            'registeredAt' => optional(
                $this->registered_at
            )?->toDateTimeString(),

            'note' => $this->note,

            'createdAt' => optional(
                $this->created_at
            )?->toISOString(),

        ];
    }
}