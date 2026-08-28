<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TeamMember;
use App\Support\PublicUpload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TeamMemberController extends Controller
{
    public function index(Request $request): Response
    {
        $query = TeamMember::query();

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(function ($q) use ($search) {
                $q->where('first_name', 'like', "%{$search}%")
                    ->orWhere('last_name', 'like', "%{$search}%")
                    ->orWhere('role', 'like', "%{$search}%");
            });
        }

        if ($request->filled('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        return Inertia::render('Admin/Team/Index', [
            'members' => $query->orderBy('order')->orderBy('last_name')->paginate(15)->withQueryString(),
            'filters' => $request->only(['search', 'is_active']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Team/Form', [
            'member' => null,
            'nextOrder' => (TeamMember::max('order') ?? 0) + 1,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['photo_url'] = $this->storePhoto($request, null);
        TeamMember::create($validated);

        return redirect()->route('admin.team.index')->with('success', 'Membre ajouté avec succès.');
    }

    public function edit(TeamMember $team): Response
    {
        return Inertia::render('Admin/Team/Form', [
            'member' => $team,
            'nextOrder' => $team->order,
        ]);
    }

    public function update(Request $request, TeamMember $team): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['photo_url'] = $this->storePhoto($request, $team->photo_url);
        $team->update($validated);

        return redirect()->route('admin.team.index')->with('success', 'Membre mis à jour avec succès.');
    }

    public function destroy(TeamMember $team): RedirectResponse
    {
        $this->deletePhoto($team->photo_url);
        $team->delete();

        return redirect()->route('admin.team.index')->with('success', 'Membre supprimé.');
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $data = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'role' => 'required|string|max:255',
            'bio' => 'nullable|string',
            'order' => 'required|integer|min:0',
            'is_active' => 'sometimes|boolean',
            'photo' => 'nullable|image|max:5120',
        ]);

        $data['is_active'] = $request->boolean('is_active', true);
        unset($data['photo']);

        return $data;
    }

    private function storePhoto(Request $request, ?string $existing): ?string
    {
        if (! $request->hasFile('photo')) {
            return $existing;
        }
        $this->deletePhoto($existing);
        $path = $request->file('photo')->store('team', 'public');

        return PublicUpload::url($path);
    }

    private function deletePhoto(?string $url): void
    {
        PublicUpload::delete($url);
    }
}
