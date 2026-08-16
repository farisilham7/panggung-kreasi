<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateStudentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Validation rules.
     */
    public function rules(): array
    {
        return [

            'guardian_id' => [
                'required',
                'exists:guardians,id',
            ],

            'name' => [
                'required',
                'string',
                'max:255',
            ],

            'nis' => [
                'required',
                'string',
                'max:50',
                Rule::unique('students', 'nis')
                    ->ignore($this->student),
            ],

            'class_name' => [
                'required',
                'string',
                'max:100',
            ],

        ];
    }

    public function messages(): array
    {
        return [

            'guardian_id.required' =>
                'Wali wajib dipilih.',

            'guardian_id.exists' =>
                'Data wali tidak ditemukan.',

            'name.required' =>
                'Nama siswa wajib diisi.',

            'nis.required' =>
                'NIS wajib diisi.',

            'nis.unique' =>
                'NIS sudah digunakan.',

            'class_name.required' =>
                'Kelas wajib diisi.',

        ];
    }
}