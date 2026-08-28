<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Publication;
use App\Support\PublicUpload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicationController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Publication::query();

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->filled('type')) {
            $query->where('type', $request->string('type'));
        }

        if ($request->filled('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        return Inertia::render('Admin/Publications/Index', [
            'publications' => $query
                ->orderByDesc('is_featured')
                ->orderBy('order')
                ->orderByDesc('published_at')
                ->paginate(15)
                ->withQueryString(),
            'filters' => $request->only(['search', 'type', 'is_active']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Publications/Form', [
            'publication' => null,
            'nextOrder' => (Publication::max('order') ?? 0) + 1,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['file_url'] = $this->storeFile($request, null);
        Publication::create($validated);

        return redirect()->route('admin.publications.index')->with('success', 'Publication ajoutée avec succès.');
    }

    public function edit(Publication $publication): Response
    {
        return Inertia::render('Admin/Publications/Form', [
            'publication' => $publication,
            'nextOrder' => $publication->order,
        ]);
    }

    public function update(Request $request, Publication $publication): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['file_url'] = $this->storeFile($request, $publication->file_url);
        $publication->update($validated);

        return redirect()->route('admin.publications.index')->with('success', 'Publication mise à jour avec succès.');
    }

    public function destroy(Publication $publication): RedirectResponse
    {
        $this->deleteFile($publication->file_url);
        $publication->delete();

        return redirect()->route('admin.publications.index')->with('success', 'Publication supprimée.');
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'type' => 'required|string|in:article,rapport,conference,these,autre',
            'description' => 'nullable|string',
            'published_at' => 'nullable|date',
            'order' => 'required|integer|min:0',
            'is_featured' => 'sometimes|boolean',
            'is_active' => 'sometimes|boolean',
            'file' => 'nullable|file|mimes:'.config('content.file_mimes').'|max:'.config('content.file_max_kb'),
        ]);

        $data['is_featured'] = $request->boolean('is_featured');
        $data['is_active'] = $request->boolean('is_active', true);
        unset($data['file']);

        return $data;
    }

    private function storeFile(Request $request, ?string $existing): ?string
    {
        if (! $request->hasFile('file')) {
            return $existing;
        }
        $this->deleteFile($existing);
        $path = $request->file('file')->store('publications', 'public');

        return PublicUpload::url($path);
    }

    private function deleteFile(?string $url): void
    {
        PublicUpload::delete($url);
    }
}
