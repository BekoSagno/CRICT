<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PageSection;
use App\Support\PublicUpload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function index(): Response
    {
        $keys = collect(config('admin_modules.section_keys', []));
        $sections = PageSection::query()
            ->whereIn('section_key', $keys)
            ->get()
            ->keyBy('section_key');

        return Inertia::render('Admin/Pages/Index', [
            'editorialPages' => config('admin_modules.editorial_pages', []),
            'sectionIntros' => config('admin_modules.section_intros', []),
            'sections' => $sections,
        ]);
    }

    public function edit(string $sectionKey): Response
    {
        $this->assertValidSectionKey($sectionKey);

        $section = PageSection::firstOrCreate(
            ['section_key' => $sectionKey],
            ['title' => config("admin_modules.labels.{$sectionKey}", $sectionKey)]
        );

        $intro = collect(config('admin_modules.section_intros', []))
            ->firstWhere('key', $sectionKey);

        $crudLinks = [];
        if ($intro) {
            $crudLinks[] = [
                'route' => $intro['crud_route'],
                'label' => $intro['crud_label'],
            ];
            foreach ($intro['extra_links'] ?? [] as $link) {
                $crudLinks[] = $link;
            }
        }

        return Inertia::render('Admin/Pages/Edit', [
            'section' => $section,
            'pageLabel' => config("admin_modules.labels.{$sectionKey}", $sectionKey),
            'sectionKey' => $sectionKey,
            'domainIcons' => config('admin_modules.domain_icons', []),
            'crudLinks' => $crudLinks,
        ]);
    }

    public function update(Request $request, string $sectionKey): RedirectResponse
    {
        $this->assertValidSectionKey($sectionKey);

        $validated = $request->validate([
            'title' => 'nullable|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'content' => 'nullable|string',
            'meta_data' => 'nullable|array',
            'image' => 'nullable|image|max:5120',
        ]);

        $section = PageSection::firstOrCreate(
            ['section_key' => $sectionKey],
            ['title' => config("admin_modules.labels.{$sectionKey}", $sectionKey)]
        );

        unset($validated['image']);

        $section->update([
            ...$validated,
            'media_url' => $this->storeImage($request, $section->media_url),
            'updated_by' => Auth::id(),
        ]);

        return redirect()
            ->route('admin.pages.index')
            ->with('success', 'Page enregistrée avec succès.');
    }

    private function storeImage(Request $request, ?string $existing): ?string
    {
        if (! $request->hasFile('image')) {
            return $existing;
        }

        $this->deleteImage($existing);
        $path = $request->file('image')->store('pages', 'public');

        return PublicUpload::url($path);
    }

    private function deleteImage(?string $url): void
    {
        PublicUpload::delete($url);
    }

    private function assertValidSectionKey(string $sectionKey): void
    {
        abort_unless(
            in_array($sectionKey, config('admin_modules.section_keys', []), true),
            404
        );
    }
}
