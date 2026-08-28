<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\RegulatoryText;
use App\Support\PublicUpload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RegulatoryTextController extends Controller
{
    public function index(Request $request): Response
    {
        $query = RegulatoryText::query();

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->filled('type')) {
            $query->where('type', $request->string('type'));
        }

        return Inertia::render('Admin/RegulatoryTexts/Index', [
            'texts' => $query->orderBy('type')->orderBy('order')->orderBy('title')->paginate(15)->withQueryString(),
            'filters' => $request->only(['search', 'type']),
            'types' => config('content.document_types'),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/RegulatoryTexts/Form', [
            'text' => null,
            'nextOrder' => (RegulatoryText::max('order') ?? 0) + 1,
            'types' => config('content.document_types'),
            'fileAccept' => config('content.file_accept'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['file_url'] = $this->storeFile($request, null);
        RegulatoryText::create($validated);

        return redirect()->route('admin.regulatory-texts.index')->with('success', 'Texte ajouté avec succès.');
    }

    public function edit(RegulatoryText $regulatory_text): Response
    {
        return Inertia::render('Admin/RegulatoryTexts/Form', [
            'text' => $regulatory_text,
            'nextOrder' => $regulatory_text->order,
            'types' => config('content.document_types'),
            'fileAccept' => config('content.file_accept'),
        ]);
    }

    public function update(Request $request, RegulatoryText $regulatory_text): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['file_url'] = $this->storeFile($request, $regulatory_text->file_url);
        $regulatory_text->update($validated);

        return redirect()->route('admin.regulatory-texts.index')->with('success', 'Texte mis à jour avec succès.');
    }

    public function destroy(RegulatoryText $regulatory_text): RedirectResponse
    {
        $this->deleteFile($regulatory_text->file_url);
        $regulatory_text->delete();

        return redirect()->route('admin.regulatory-texts.index')->with('success', 'Texte supprimé.');
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'type' => 'required|string|in:'.implode(',', array_keys(config('content.document_types'))),
            'description' => 'nullable|string',
            'order' => 'required|integer|min:0',
            'file' => 'nullable|file|mimes:'.config('content.file_mimes').'|max:'.config('content.file_max_kb'),
        ]);

        unset($data['file']);

        return $data;
    }

    private function storeFile(Request $request, ?string $existing): ?string
    {
        if (! $request->hasFile('file')) {
            return $existing;
        }
        $this->deleteFile($existing);
        $path = $request->file('file')->store('regulatory-texts', 'public');

        return PublicUpload::url($path);
    }

    private function deleteFile(?string $url): void
    {
        PublicUpload::delete($url);
    }
}
