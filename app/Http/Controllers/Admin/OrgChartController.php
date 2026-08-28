<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\OrgChartNode;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrgChartController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/OrgChart/Index', [
            'nodes' => OrgChartNode::query()
                ->with('parent:id,title')
                ->orderBy('order')
                ->orderBy('title')
                ->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/OrgChart/Form', [
            'node' => null,
            'parents' => $this->parentOptions(),
            'nextOrder' => (OrgChartNode::max('order') ?? 0) + 1,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        OrgChartNode::create($this->validated($request));

        return redirect()
            ->route('admin.org-chart.index')
            ->with('success', 'Nœud ajouté à l\'organigramme.');
    }

    public function edit(OrgChartNode $org_chart): Response
    {
        return Inertia::render('Admin/OrgChart/Form', [
            'node' => $org_chart,
            'parents' => $this->parentOptions($org_chart->id),
            'nextOrder' => $org_chart->order,
        ]);
    }

    public function update(Request $request, OrgChartNode $org_chart): RedirectResponse
    {
        $org_chart->update($this->validated($request, $org_chart->id));

        return redirect()
            ->route('admin.org-chart.index')
            ->with('success', 'Nœud mis à jour.');
    }

    public function destroy(OrgChartNode $org_chart): RedirectResponse
    {
        $org_chart->delete();

        return redirect()
            ->route('admin.org-chart.index')
            ->with('success', 'Nœud supprimé (les enfants aussi).');
    }

    /** @return array<string, mixed> */
    private function validated(Request $request, ?int $ignoreId = null): array
    {
        $data = $request->validate([
            'parent_id' => 'nullable|exists:org_chart_nodes,id',
            'title' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'order' => 'required|integer|min:0',
            'is_highlight' => 'sometimes|boolean',
        ]);

        $data['parent_id'] = $request->filled('parent_id') ? $request->integer('parent_id') : null;

        if ($ignoreId && $data['parent_id'] === $ignoreId) {
            abort(422, 'Un nœud ne peut pas être son propre parent.');
        }

        $data['is_highlight'] = $request->boolean('is_highlight');

        return $data;
    }

    /** @return \Illuminate\Support\Collection<int, OrgChartNode> */
    private function parentOptions(?int $excludeId = null)
    {
        return OrgChartNode::query()
            ->when($excludeId, fn ($q) => $q->where('id', '!=', $excludeId))
            ->orderBy('order')
            ->orderBy('title')
            ->get(['id', 'title', 'parent_id']);
    }
}
