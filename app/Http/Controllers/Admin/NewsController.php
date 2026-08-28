<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\News;
use App\Support\PublicUpload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    public function index(Request $request): Response
    {
        $query = News::query();

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('excerpt', 'like', "%{$search}%");
            });
        }

        if ($request->filled('category')) {
            $query->where('category', $request->string('category'));
        }

        if ($request->filled('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        return Inertia::render('Admin/News/Index', [
            'news' => $query
                ->orderByDesc('is_featured')
                ->orderBy('order')
                ->orderByDesc('published_at')
                ->paginate(12)
                ->withQueryString(),
            'filters' => $request->only(['search', 'category', 'is_active']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/News/Form', [
            'newsItem' => null,
            'nextOrder' => (News::max('order') ?? 0) + 1,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['image_url'] = $this->storeImage($request, null);

        News::create($validated);

        return redirect()
            ->route('admin.news.index')
            ->with('success', 'Actualité ajoutée avec succès.');
    }

    public function edit(News $news): Response
    {
        return Inertia::render('Admin/News/Form', [
            'newsItem' => $news,
            'nextOrder' => $news->order,
        ]);
    }

    public function update(Request $request, News $news): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['image_url'] = $this->storeImage($request, $news->image_url);

        $news->update($validated);

        return redirect()
            ->route('admin.news.index')
            ->with('success', 'Actualité mise à jour avec succès.');
    }

    public function destroy(News $news): RedirectResponse
    {
        $this->deleteImage($news->image_url);
        $news->delete();

        return redirect()
            ->route('admin.news.index')
            ->with('success', 'Actualité supprimée.');
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'nullable|string|max:500',
            'content' => 'nullable|string',
            'category' => 'required|string|in:recherche,evenement,partenariat,distinction,autre',
            'published_at' => 'nullable|date',
            'order' => 'required|integer|min:0',
            'is_featured' => 'sometimes|boolean',
            'is_active' => 'sometimes|boolean',
            'image' => 'nullable|image|max:5120',
        ]);

        $data['is_featured'] = $request->boolean('is_featured');
        $data['is_active'] = $request->boolean('is_active', true);
        unset($data['image']);

        return $data;
    }

    private function storeImage(Request $request, ?string $existing): ?string
    {
        if (! $request->hasFile('image')) {
            return $existing;
        }

        $this->deleteImage($existing);

        $path = $request->file('image')->store('news', 'public');

        return PublicUpload::url($path);
    }

    private function deleteImage(?string $url): void
    {
        PublicUpload::delete($url);
    }
}
