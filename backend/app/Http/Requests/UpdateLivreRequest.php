<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateLivreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // PUT : remplacement complet, tous les champs sont obligatoires.
        // PATCH : un champ n'est validé que s'il est transmis.
        $presence = $this->isMethod('put') ? ['required'] : ['sometimes', 'required'];

        return [
            'titre'    => [...$presence, 'string', 'max:255'],
            'auteur'   => [...$presence, 'string', 'max:150'],
            'prix'     => [...$presence, 'numeric', 'min:0'],
            'quantite' => [...$presence, 'integer', 'min:0'],
        ];
    }
}