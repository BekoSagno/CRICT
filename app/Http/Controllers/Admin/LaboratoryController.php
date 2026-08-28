<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Department;
use App\Models\Laboratory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LaboratoryController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Laboratory::query()->with('department:id,name');

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('head_person', 'like', "%{$search}%");
            });
        }

        if ($request->filled('department_id')) {
            $query->where('department_id', $request->integer('department_id'));
        }

        return Inertia::render('Admin/Laboratories/Index', [
            'laboratories' => $query
                ->orderBy('order')
                ->orderBy('name')
                ->paginate(15)
                ->withQueryString(),
            'departments' => Department::query()
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name']),
            'filters' => $request->only(['search', 'department_id']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Laboratories/Form', [
            'laboratory' => null,
            'departments' => $this->activeDepartments(),
            'nextOrder' => (Laboratory::max('order') ?? 0) + 1,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Laboratory::create($this->validated($request));

        return redirect()
            ->route('admin.laboratories.index')
            ->with('success', 'Laboratoire ajouté avec succès.');
    }

    public function edit(Laboratory $laboratory): Response
    {
        $laboratory->load('department:id,name');

        return Inertia::render('Admin/Laboratories/Form', [
            'laboratory' => $laboratory,
            'departments' => $this->departmentsForForm($laboratory->department_id),
            'nextOrder' => $laboratory->order,
        ]);
    }

    public function update(Request $request, Laboratory $laboratory): RedirectResponse
    {
        $laboratory->update($this->validated($request));

        return redirect()
            ->route('admin.laboratories.index')
            ->with('success', 'Laboratoire mis à jour avec succès.');
    }

    public function destroy(Laboratory $laboratory): RedirectResponse
    {
        $laboratory->delete();

        return redirect()
            ->route('admin.laboratories.index')
            ->with('success', 'Laboratoire supprimé.');
    }

    /** @return \Illuminate\Database\Eloquent\Collection<int, Department> */
    private function activeDepartments()
    {
        return Department::query()
            ->where('is_active', true)
            ->orderBy('order')
            ->orderBy('name')
            ->get(['id', 'name']);
    }

    /** @return \Illuminate\Database\Eloquent\Collection<int, Department> */
    private function departmentsForForm(?int $includeId = null)
    {
        $departments = $this->activeDepartments();

        if ($includeId && ! $departments->contains('id', $includeId)) {
            $extra = Department::query()->where('id', $includeId)->first(['id', 'name']);
            if ($extra) {
                $departments->prepend($extra);
            }
        }

        return $departments;
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        return $request->validate([
            'department_id' => 'required|exists:departments,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'head_person' => 'nullable|string|max:255',
            'order' => 'required|integer|min:0',
        ]);
    }
}
