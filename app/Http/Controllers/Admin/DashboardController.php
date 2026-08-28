<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\Department;
use App\Models\Laboratory;
use App\Models\News;
use App\Models\TeamMember;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'news' => News::where('is_active', true)->count(),
                'departments' => Department::where('is_active', true)->count(),
                'laboratories' => Laboratory::count(),
                'team' => TeamMember::where('is_active', true)->count(),
            ],
            'recentNews' => News::query()
                ->orderByDesc('created_at')
                ->limit(4)
                ->get(['id', 'title', 'category', 'published_at', 'is_active', 'is_featured']),
            'recentLogs' => AuditLog::with('user:id,name')
                ->orderByDesc('created_at')
                ->limit(5)
                ->get(),
        ]);
    }
}
