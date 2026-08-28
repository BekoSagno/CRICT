<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Project::query();

        if ($search = $request->string('search')->trim()->toString()) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }

        if ($request->filled('is_featured')) {
            $query->where('is_featured', $request->boolean('is_featured'));
        }

        return Inertia::render('Admin/Projects/Index', [
            'projects' => $query->orderBy('status')->orderBy('order')->paginate(15)->withQueryString(),
            'filters' => $request->only(['search', 'status', 'is_featured']),
            'statuses' => config('content.project_statuses'),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Projects/Form', [
            'project' => null,
            'nextOrder' => (Project::max('order') ?? 0) + 1,
            'statuses' => config('content.project_statuses'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Project::create($this->validated($request));

        return redirect()->route('admin.projects.index')->with('success', 'Projet ajouté avec succès.');
    }

    public function edit(Project $project): Response
    {
        return Inertia::render('Admin/Projects/Form', [
            'project' => $project,
            'nextOrder' => $project->order,
            'statuses' => config('content.project_statuses'),
        ]);
    }

    public function update(Request $request, Project $project): RedirectResponse
    {
        $project->update($this->validated($request));

        return redirect()->route('admin.projects.index')->with('success', 'Projet mis à jour avec succès.');
    }

    public function destroy(Project $project): RedirectResponse
    {
        $project->delete();

        return redirect()->route('admin.projects.index')->with('success', 'Projet supprimé.');
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $request->merge([
            'website_url' => $request->input('website_url') ?: null,
            'progress' => $request->input('progress') === '' || $request->input('progress') === null
                ? null
                : $request->input('progress'),
        ]);

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|string|in:'.implode(',', array_keys(config('content.project_statuses'))),
            'website_url' => 'nullable|url|max:255',
            'progress' => 'nullable|integer|min:0|max:100',
            'order' => 'required|integer|min:0',
            'is_featured' => 'sometimes|boolean',
        ]);

        $data['is_featured'] = $request->boolean('is_featured', true);
        $data['website_url'] = $data['website_url'] ?: null;

        return $data;
    }
}
