<!doctype html><html lang="en"><head><title>Admin Dashboard</title><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/controls.css"><script defer src="/site.js"></script></head><body>
<div dir="ltr" class="min-h-screen bg-[#F4F5F6] text-[#485563]">
<div role="region" aria-label="Session" class="sticky top-0 z-40 border-b-2 border-[#C49A35] bg-[#061B2C] px-4 py-2.5 text-white shadow-sm">
<div class="mx-auto flex max-w-[1600px] flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
<div class="flex items-start gap-2.5 sm:items-center">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-triangle-exclamation-point lucide-alert-triangle lucide-triangle-alert mt-0.5 h-4 w-4 shrink-0 text-[#C49A35] sm:mt-0" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
<p class="text-xs leading-snug sm:text-[13px]">
<strong class="font-bold tracking-wide text-[#C49A35]">{{ auth()->user()->role }}</strong> <span class="text-white/90">{{ auth()->user()->email }}</span>
</p>
</div>
<div class="flex shrink-0 items-center gap-2 pl-6 sm:pl-0">
<span class="rounded-sm border border-white/20 bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/90"><form action="/api/auth/signout" method="post">@csrf <button>Sign out</button></form></span>
</div>
</div>
</div>
<div class="mx-auto flex min-h-[calc(100vh-52px)] max-w-[1600px]">
<aside class="hidden w-72 shrink-0 border-r border-[#DCE2E8] lg:block">
<div class="sticky top-[44px] h-[calc(100vh-44px)]">
<div class="flex h-full flex-col bg-[#082840] text-white">
<div class="flex items-center gap-3 border-b border-white/10 px-4 py-4">
<div class="h-10 w-10 shrink-0 overflow-hidden rounded-sm border border-[#C49A35]/40 bg-white">
<img src="/images/brand/shams-al-diyar-logo.jpeg" alt="Shams Al Diyar Contracting" class="h-full w-full object-contain"/>
</div>
<div class="min-w-0">
<p class="truncate text-xs font-bold uppercase tracking-wider text-white">Shams Al Diyar</p>
<p class="truncate text-[11px] font-medium text-[#C49A35]">Admin Console</p>
</div>
</div>
<nav aria-label="Admin Dashboard Modules" class="flex-1 overflow-y-auto px-3 py-4">
<div class="space-y-5">
<div>
<p class="mb-2 px-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">Control Center</p>
<ul class="space-y-1">
@if(in_array('overview',$modules))
<li>
<button type="button" data-module="overview"  class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-dashboard h-4 w-4 shrink-0 text-[#061B2C]" aria-hidden="true"><rect width="7" height="9" x="3" y="3" rx="1"></rect><rect width="7" height="5" x="14" y="3" rx="1"></rect><rect width="7" height="9" x="14" y="12" rx="1"></rect><rect width="7" height="5" x="3" y="16" rx="1"></rect></svg>
<span class="truncate">Overview</span>
</span>
</button>
</li>
@endif
</ul>
</div>
<div>
<p class="mb-2 px-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">Content &amp; Catalogue</p>
<ul class="space-y-1">
@if(in_array('website-content',$modules))
<li>
<button type="button" data-module="website-content" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building-complex lucide-building-2 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M10 12h4"></path><path d="M10 8h4"></path><path d="M14 21v-3a2 2 0 0 0-4 0v3"></path><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"></path><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"></path></svg>
<span class="truncate">Website Content</span>
</span>
</button>
</li>
@endif
@if(in_array('services',$modules))
<li>
<button type="button" data-module="services" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-wrench h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"></path></svg>
<span class="truncate">Services</span>
</span>
<span class="shrink-0 rounded-sm px-1.5 py-0.5 text-[11px] font-semibold tabular-nums bg-white/10 text-white/80">{{ isset($inbox['services'])?$inbox['services']->total():count($data['services']??[]) }}</span>
</button>
</li>
@endif
@if(in_array('projects',$modules))
<li>
<button type="button" data-module="projects" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-folder-kanban h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2"></path><path d="M8 10v4"></path><path d="M12 10v2"></path><path d="M16 10v6"></path></svg>
<span class="truncate">Projects</span>
</span>
<span class="shrink-0 rounded-sm px-1.5 py-0.5 text-[11px] font-semibold tabular-nums bg-white/10 text-white/80">{{ isset($inbox['projects'])?$inbox['projects']->total():count($data['projects']??[]) }}</span>
</button>
</li>
@endif
@if(in_array('vacancies',$modules))
<li>
<button type="button" data-module="vacancies" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-briefcase h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
<span class="truncate">Job Vacancies</span>
</span>
<span class="shrink-0 rounded-sm px-1.5 py-0.5 text-[11px] font-semibold tabular-nums bg-white/10 text-white/80">{{ isset($inbox['vacancies'])?$inbox['vacancies']->total():count($data['vacancies']??[]) }}</span>
</button>
</li>
@endif
@if(in_array('testimonials',$modules))
<li>
<button type="button" data-module="testimonials" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square-quote h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M14 14a2 2 0 0 0 2-2V8h-2"></path><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path><path d="M8 14a2 2 0 0 0 2-2V8H8"></path></svg>
<span class="truncate">Testimonials</span>
</span>
<span class="shrink-0 rounded-sm px-1.5 py-0.5 text-[11px] font-semibold tabular-nums bg-white/10 text-white/80">{{ isset($inbox['testimonials'])?$inbox['testimonials']->total():count($data['testimonials']??[]) }}</span>
</button>
</li>
@endif
@if(in_array('banners',$modules))
<li>
<button type="button" data-module="banners" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-megaphone h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"></path><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"></path><path d="M8 6v8"></path></svg>
<span class="truncate">Website Banners</span>
</span>
<span class="shrink-0 rounded-sm px-1.5 py-0.5 text-[11px] font-semibold tabular-nums bg-white/10 text-white/80">{{ isset($inbox['banners'])?$inbox['banners']->total():count($data['banners']??[]) }}</span>
</button>
</li>
@endif
</ul>
</div>
<div>
<p class="mb-2 px-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">Submissions &amp; CRM</p>
<ul class="space-y-1">
@if(in_array('applications',$modules))
<li>
<button type="button" data-module="applications" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-check h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="m16 11 2 2 4-4"></path><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
<span class="truncate">Job Applications</span>
</span>
<span class="shrink-0 rounded-sm px-1.5 py-0.5 text-[11px] font-semibold tabular-nums bg-white/10 text-white/80">{{ isset($inbox['applications'])?$inbox['applications']->total():count($data['applications']??[]) }}</span>
</button>
</li>
@endif
@if(in_array('enquiries',$modules))
<li>
<button type="button" data-module="enquiries" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-inbox h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11"></path></svg>
<span class="truncate">Customer Enquiries</span>
</span>
<span class="shrink-0 rounded-sm px-1.5 py-0.5 text-[11px] font-semibold tabular-nums bg-white/10 text-white/80">{{ isset($inbox['enquiries'])?$inbox['enquiries']->total():count($data['enquiries']??[]) }}</span>
</button>
</li>
@endif
@if(in_array('quotations',$modules))
<li>
<button type="button" data-module="quotations" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-spreadsheet h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M8 13h2"></path><path d="M14 13h2"></path><path d="M8 17h2"></path><path d="M14 17h2"></path></svg>
<span class="truncate">Quotation Requests</span>
</span>
<span class="shrink-0 rounded-sm px-1.5 py-0.5 text-[11px] font-semibold tabular-nums bg-white/10 text-white/80">{{ isset($inbox['quotations'])?$inbox['quotations']->total():count($data['quotations']??[]) }}</span>
</button>
</li>
@endif
</ul>
</div>
<div>
<p class="mb-2 px-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">Localization &amp; Config</p>
<ul class="space-y-1">
@if(in_array('languages',$modules))
<li>
<button type="button" data-module="languages" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-globe h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
<span class="truncate">Language Management</span>
</span>
</button>
</li>
@endif
@if(in_array('contact',$modules))
<li>
<button type="button" data-module="contact" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg>
<span class="truncate">Contact Management</span>
</span>
</button>
</li>
@endif
@if(in_array('social',$modules))
<li>
<button type="button" data-module="social" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-share-2 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"></line><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"></line></svg>
<span class="truncate">Social Media Settings</span>
</span>
</button>
</li>
@endif
@if(in_array('seo',$modules))
<li>
<button type="button" data-module="seo" class="group flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-2 text-left text-sm font-medium transition-colors text-white/80 hover:bg-white/10 hover:text-white">
<span class="flex min-w-0 items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
<span class="truncate">SEO Settings</span>
</span>
</button>
</li>
@endif
</ul>
</div>
</div>
</nav>
<div class="border-t border-white/10 px-4 py-3 text-[11px] text-white/70">
<div class="flex items-center gap-1.5 font-semibold text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hard-hat h-3.5 w-3.5" aria-hidden="true"><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"></path><path d="M14 6a6 6 0 0 1 6 6v3"></path><path d="M4 15v-3a6 6 0 0 1 6-6"></path><rect x="2" y="15" width="20" height="4" rx="1"></rect></svg>
<span>BUILT ON EXPERIENCE.</span>
</div>
<p class="mt-1 leading-relaxed text-white/60">Doha, Qatar • Administration</p>
</div>
</div>
</div>
</aside>
<div class="flex min-w-0 flex-1 flex-col">
<header class="border-b border-[#DCE2E8] bg-white px-4 py-3 sm:px-6">
<div class="flex flex-wrap items-center justify-between gap-3">
<div class="flex items-center gap-3">
<button type="button" data-drawer="1" aria-label="Open navigation menu" class="inline-flex items-center gap-2 rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] px-2.5 py-1.5 text-xs font-semibold text-[#082840] hover:border-[#082840] lg:hidden">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu h-4 w-4" aria-hidden="true"><path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path></svg>
<span>Modules</span>
</button>
<div class="text-xs text-[#485563]">
<span class="font-semibold text-[#082840]">Shams Al Diyar Contracting</span>
<span class="mx-1.5 text-[#DCE2E8]">/</span>
<span>Admin Preview</span>
</div>
</div>
<div class="flex flex-wrap items-center gap-2">
<div role="group" aria-label="Site preview locale" class="inline-flex items-center rounded-sm border border-[#DCE2E8] bg-[#F4F5F6] p-0.5 text-xs">
<button type="button" data-lang="en" class="rounded-sm px-2.5 py-1 font-semibold transition-colors bg-[#082840] text-white">EN</button>
<button type="button" data-lang="ar" class="rounded-sm px-2.5 py-1 font-semibold transition-colors text-[#485563] hover:text-[#082840]">AR</button>
</div>
<a href="/en" class="inline-flex items-center gap-1.5 rounded-sm border border-[#082840] bg-white px-3 py-1.5 text-xs font-semibold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white">
<span>View Public Site (EN)</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link h-3.5 w-3.5" aria-hidden="true"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>
</a>
</div>
</div>
</header>
<main class="flex-1 p-4 sm:p-6 lg:p-8">
<div class="mx-auto max-w-6xl">@include('admin.modules')</div>
</main>
</div>
</div>
</div>
</body></html>