<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class StudentResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [

    'id' => (string) $this->id,

    'guardianId' => (string) $this->guardian_id,

    'guardianName' => optional(
        $this->guardian
    )->name,

    'name' => $this->name,

    'nis' => $this->nis,

    'className' => $this->class_name,

    'attendance' => optional(
        $this->invitation
    )->attendance ?? 'Menunggu',

    'createdAt' => optional(
        $this->created_at
    )->toISOString(),

];
    }
}