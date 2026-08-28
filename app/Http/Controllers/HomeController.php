<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\News;
use App\Models\OrgChartNode;
use App\Models\PageSection;
use App\Models\Partner;
use App\Models\Project;
use App\Models\Publication;
use App\Models\RegulatoryText;
use App\Models\TeamMember;
use App\Models\Testimonial;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Home', [
            'sections' => PageSection::all()->keyBy('section_key'),
            'departments' => Department::with(['laboratories' => fn ($q) => $q->orderBy('order')])
                ->where('is_active', true)
                ->orderBy('order')
                ->get(),
            'team' => TeamMember::where('is_active', true)->orderBy('order')->get(),
            'projects' => Project::query()->orderBy('status')->orderBy('order')->get(),
            'publications' => Publication::query()
                ->where('is_active', true)
                ->orderBy('order')
                ->get(),
            'regulatoryTexts' => RegulatoryText::query()->orderBy('type')->orderBy('order')->get(),
            'partners' => Partner::where('is_active', true)->orderBy('order')->get(),
            'testimonials' => Testimonial::where('is_active', true)->orderBy('order')->get(),
            'news' => News::where('is_active', true)
                ->orderByDesc('is_featured')
                ->orderBy('order')
                ->orderByDesc('published_at')
                ->get(),
            'orgChart' => OrgChartNode::buildTree(
                OrgChartNode::query()->orderBy('order')->get()
            ),
        ]);
    }
}
