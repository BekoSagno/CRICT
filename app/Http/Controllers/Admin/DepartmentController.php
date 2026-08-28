<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Department;
use App\Support\PublicUpload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DepartmentController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Department::query()->withCount('laboratories');

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->filled('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
        }

        return Inertia::render('Admin/Departments/Index', [
            'departments' => $query
                ->orderBy('order')
                ->orderBy('name')
                ->paginate(12)
                ->withQueryString(),
            'filters' => $request->only(['search', 'is_active']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Departments/Form', [
            'department' => null,
            'nextOrder' => (Department::max('order') ?? 0) + 1,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['image_url'] = $this->storeImage($request, null);
        Department::create($validated);

        return redirect()
            ->route('admin.departments.index')
            ->with('success', 'Département ajouté avec succès.');
    }

    public function edit(Department $department): Response
    {
        return Inertia::render('Admin/Departments/Form', [
            'department' => $department,
            'nextOrder' => $department->order,
        ]);
    }

    public function update(Request $request, Department $department): RedirectResponse
    {
        $validated = $this->validated($request);
        $validated['image_url'] = $this->storeImage($request, $department->image_url);
        $department->update($validated);

        return redirect()
            ->route('admin.departments.index')
            ->with('success', 'Département mis à jour avec succès.');
    }

    public function destroy(Department $department): RedirectResponse
    {
        $this->deleteImage($department->image_url);
        $department->delete();

        return redirect()
            ->route('admin.departments.index')
            ->with('success', 'Département supprimé.');
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'order' => 'required|integer|min:0',
            'is_active' => 'sometimes|boolean',
            'image' => 'nullable|image|max:5120',
        ]);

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
        $path = $request->file('image')->store('departments', 'public');

        return PublicUpload::url($path);
    }

    private function deleteImage(?string $url): void
    {
        PublicUpload::delete($url);
    }
}
