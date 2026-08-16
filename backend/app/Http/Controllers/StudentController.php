<?php

namespace App\Http\Controllers;

use App\Models\Student;
use App\Http\Resources\StudentResource;
use App\Http\Requests\StoreStudentRequest;
use App\Http\Requests\UpdateStudentRequest;

class StudentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return StudentResource::collection(

            Student::with(

                'guardian',

                'invitation'

            )->latest()->get()

        );
    }

    /**
     * Store a newly created resource.
     */
    public function store(
        StoreStudentRequest $request
    )
    {
        $student = Student::create(

            $request->validated()

        );

        return response()->json([

            'data' => new StudentResource(

                $student->load(

                    'guardian',

                    'invitation'

                )

            ),

        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(
        Student $student
    )
    {
        return response()->json([

            'data' => new StudentResource(

                $student->load(

                    'guardian',

                    'invitation'

                )

            ),

        ]);
    }

    /**
     * Update the specified resource.
     */
    public function update(
        UpdateStudentRequest $request,
        Student $student
    )
    {
        $student->update(

            $request->validated()

        );

        return response()->json([

            'data' => new StudentResource(

                $student->fresh()->load(

                    'guardian',
                    
                    'invitation'

                )

            ),

        ]);
    }

    /**
     * Remove the specified resource.
     */
    public function destroy(
        Student $student
    )
    {
        $student->delete();

        return response()->json([

            'success' => true,

            'message' => 'Student deleted successfully.',

        ]);
    }
}