<?php

namespace App\Http\Controllers;

use App\Models\Guardian;
use App\Http\Resources\GuardianResource;
use App\Http\Requests\StoreGuardianRequest;
use App\Http\Requests\UpdateGuardianRequest;

class GuardianController extends Controller
{
    public function index()
    {
        return GuardianResource::collection(
            Guardian::latest()->get()
        );
    }

    public function store(StoreGuardianRequest $request)
    {
        $guardian = Guardian::create([
            'name' => $request->name,
            'phone' => $request->phone,
            'address' => $request->address,
        ]);

        return new GuardianResource($guardian);
    }

    public function show(Guardian $guardian)
    {
        return new GuardianResource($guardian);
    }

    public function update(UpdateGuardianRequest $request, Guardian $guardian)
    {
        $guardian->update([
            'name' => $request->name,
            'phone' => $request->phone,
            'address' => $request->address,
        ]);

        return new GuardianResource($guardian->fresh());
    }

    public function destroy(Guardian $guardian)
    {
        $guardian->delete();

        return response()->json([
            'success' => true,
            'message' => 'Guardian deleted successfully.',
        ]);
    }
}
