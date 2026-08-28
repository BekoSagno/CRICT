<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use App\Support\PublicUpload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PartnerController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Partner::query();

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where('name', 'like', "%{$search}%");
        }

        if ($request->filled('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        return Inertia::render('Admin/Partners/Index', [
            'partners' => $query->orderBy('order')->orderBy('name')->paginate(18)->withQueryString(),
            'filters' => $request->only(['search', 'is_active']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Partners/Form', [
            'partner' => null,
            'nextOrder' => (Partner::max('order') ?? 0) + 1,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['logo_url'] = $this->storeLogo($request, null);
        Partner::create($validated);

        return redirect()->route('admin.partners.index')->with('success', 'Partenaire ajouté avec succès.');
    }

    public function edit(Partner $partner): Response
    {
        return Inertia::render('Admin/Partners/Form', [
            'partner' => $partner,
            'nextOrder' => $partner->order,
        ]);
    }

    public function update(Request $request, Partner $partner): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['logo_url'] = $this->storeLogo($request, $partner->logo_url);
        $partner->update($validated);

        return redirect()->route('admin.partners.index')->with('success', 'Partenaire mis à jour avec succès.');
    }

    public function destroy(Partner $partner): RedirectResponse
    {
        $this->deleteLogo($partner->logo_url);
        $partner->delete();

        return redirect()->route('admin.partners.index')->with('success', 'Partenaire supprimé.');
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'website_url' => 'nullable|url|max:500',
            'order' => 'required|integer|min:0',
            'is_active' => 'sometimes|boolean',
            'logo' => 'nullable|image|max:5120',
        ]);

        $data['is_active'] = $request->boolean('is_active', true);
        unset($data['logo']);

        return $data;
    }

    private function storeLogo(Request $request, ?string $existing): ?string
    {
        if (! $request->hasFile('logo')) {
            return $existing;
        }
        $this->deleteLogo($existing);
        $path = $request->file('logo')->store('partners', 'public');

        return PublicUpload::url($path);
    }

    private function deleteLogo(?string $url): void
    {
        PublicUpload::delete($url);
    }
}
