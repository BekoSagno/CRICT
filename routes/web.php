<?php

use App\Http\Controllers\Admin\AuditController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\DepartmentController;
use App\Http\Controllers\Admin\LaboratoryController;
use App\Http\Controllers\Admin\OrgChartController;
use App\Http\Controllers\Admin\PageController;
use App\Http\Controllers\Admin\NewsController;
use App\Http\Controllers\Admin\PartnerController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\PublicationController;
use App\Http\Controllers\Admin\RegulatoryTextController;
use App\Http\Controllers\Admin\TeamMemberController;
use App\Http\Controllers\Admin\TestimonialController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    Route::redirect('/sections', '/admin/pages')->name('sections.index');
    Route::get('/pages', [PageController::class, 'index'])->name('pages.index');
    Route::get('/pages/{sectionKey}/edit', [PageController::class, 'edit'])->name('pages.edit');
    Route::put('/pages/{sectionKey}', [PageController::class, 'update'])->name('pages.update');
    Route::resource('org-chart', OrgChartController::class)->except(['show']);
    Route::get('/audit-logs', [AuditController::class, 'index'])->name('audit.index');
    Route::resource('departments', DepartmentController::class)->except(['show']);
    Route::resource('laboratories', LaboratoryController::class)->except(['show']);
    Route::resource('team', TeamMemberController::class)->except(['show']);
    Route::resource('partners', PartnerController::class)->except(['show']);
    Route::resource('projects', ProjectController::class)->except(['show']);
    Route::resource('publications', PublicationController::class)->except(['show']);
    Route::resource('regulatory-texts', RegulatoryTextController::class)->except(['show']);
    Route::resource('testimonials', TestimonialController::class)->except(['show']);
    Route::resource('news', NewsController::class)->except(['show']);
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
