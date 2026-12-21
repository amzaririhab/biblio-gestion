<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreLivreRequest;
use App\Http\Resources\LivreResource;
use App\Models\Livre;
use App\Http\Requests\UpdateLivreRequest;

class LivreController extends Controller
{
    public function index()
    {
        return LivreResource::collection(Livre::orderByDesc('id')->get());
    }

    public function store(StoreLivreRequest $request)
    {
        $livre = Livre::create($request->validated());

        return (new LivreResource($livre))->response()->setStatusCode(201);
    }

    public function show(string $id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json(['message' => 'Livre introuvable.'], 404);
        }

        return new LivreResource($livre);
    }
        public function update(UpdateLivreRequest $request, string $id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json(['message' => 'Livre introuvable.'], 404);
        }

        $livre->update($request->validated());

        return new LivreResource($livre);
    }

    public function destroy(string $id)
    {
        $livre = Livre::find($id);

        if (!$livre) {
            return response()->json(['message' => 'Livre introuvable.'], 404);
        }

        $livre->delete();

        return response()->json(['message' => 'Livre supprimé avec succès.'], 200);
    }































}