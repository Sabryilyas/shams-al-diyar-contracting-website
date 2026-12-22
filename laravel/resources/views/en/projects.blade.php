<section class="relative overflow-hidden bg-[#061B2C] text-white">
<div class="absolute inset-0">
<img src="/images/hero/hero-construction-site.jpg" alt="OUR PROJECTS" sizes="100vw" class="object-cover object-center opacity-25" loading="eager" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-b from-[#061B2C]/85 via-[#082840]/85 to-[#061B2C]">
</div>
</div>
<div aria-hidden="true" class="relative h-1 w-full bg-[#C49A35]">
</div>
<div class="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-18">
<nav aria-label="Breadcrumb" class="text-xs font-medium sm:text-sm mb-5 sm:mb-6">
<ol class="flex flex-wrap items-center gap-1.5">
<li class="flex items-center gap-1.5">
<a href="/en" class="transition-colors text-slate-300 hover:text-[#C49A35]">Home</a>
</li>
<li class="flex items-center gap-1.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right rtl-flip h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>
<span aria-current="page" class="font-semibold text-white">Projects</span>
</li>
</ol>
</nav>
<div class="max-w-3xl">
<div class="mb-3.5 flex flex-wrap items-center gap-3 sm:mb-4">
<span class="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
<span aria-hidden="true" class="h-[2px] w-7 bg-[#C49A35]">
</span>PORTFOLIO</span>
</div>
<h1 class="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">OUR PROJECTS</h1>
<p class="mt-3.5 text-[15px] leading-relaxed text-slate-200 sm:mt-4 sm:text-lg">A transparent record of {{ $settings['companyName'][$lang] }}’s ongoing and completed works in Qatar.</p>
</div>
</div>
</section>
<section class="border-b border-[#DCE2E8] bg-white py-14 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="flex flex-col gap-5 border-b border-[#DCE2E8] pb-6 lg:flex-row lg:items-center lg:justify-between">
<div role="tablist" aria-label="OUR PROJECTS" class="flex flex-wrap gap-2">
<button type="button" role="tab" aria-selected="true" data-filter="all" class="border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#082840] bg-[#082840] text-white">All</button>
<button type="button" role="tab" aria-selected="false" data-filter="ongoing" class="border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]">Ongoing</button>
<button type="button" role="tab" aria-selected="false" data-filter="completed" class="border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]">Completed</button>
<button type="button" role="tab" aria-selected="false" data-filter="residential" class="border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]">Residential</button>
<button type="button" role="tab" aria-selected="false" data-filter="commercial" class="border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]">Commercial</button>
<button type="button" role="tab" aria-selected="false" data-filter="industrial" class="border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]">Industrial</button>
<button type="button" role="tab" aria-selected="false" data-filter="renovation" class="border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]">Renovation</button>
</div>
<span class="tabular-nums text-xs font-bold uppercase tracking-wider text-[#485563]"><span data-count>{{ count($data['projects']) }}</span> / {{ count($data['projects']) }}</span>
</div>
@if(count($data['projects']))
@include('projects-grid')
@else
<div class="mt-10 border border-[#DCE2E8] bg-[#F4F5F6] p-8 sm:p-14">
<div class="mx-auto max-w-2xl text-center">
<div class="mx-auto mb-5 flex h-16 w-16 items-center justify-center border border-[#C49A35] bg-white text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-folder-kanban h-8 w-8 text-[#C49A35]" aria-hidden="true"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2"></path><path d="M8 10v4"></path><path d="M12 10v2"></path><path d="M16 10v6"></path></svg>
</div>
<h2 class="text-2xl font-bold text-[#082840]">No Published Projects Yet</h2>
<p class="mt-3.5 text-sm leading-relaxed text-[#485563] sm:text-base">Following our strict accuracy policy, we publish only verified, management-approved projects with authentic site photography. As our Doha engagements are documented and approved, they will appear here—or can be previewed via the Admin Dashboard.</p>
<div class="mt-8 flex flex-wrap justify-center gap-3.5">
<a href="/en/request-quote" class="inline-flex items-center gap-2 border-b-2 border-[#C49A35] bg-[#082840] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]">
<span>Request a Consultation</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
<a href="/en/services" class="inline-flex items-center gap-2 border border-[#082840] bg-white px-6 py-3 text-sm font-bold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white">
<span>Browse Our 12 Services</span>
</a>
</div>
</div>
</div>
@endif
</div>
</section>
<section class="bg-[#F4F5F6] py-16 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">HOW WE WORK</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">FIVE-STEP PROJECT APPROACH</h2>
<p class="mt-4 text-base leading-relaxed sm:text-[1.0625rem] text-[#485563]">A structured, accountable workflow from initial site assessment through final handover and review.</p>
</div>
<div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-5">
<article class="flex flex-col border border-[#DCE2E8] bg-white p-5">
<div class="flex items-center justify-between">
<span class="tabular-nums bg-[#082840] px-2.5 py-1 text-xs font-bold text-[#C49A35]">01</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check lucide-check-circle-2 h-4 w-4 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m16 9-5.5 5.5L8 12"></path></svg>
</div>
<h3 class="mt-4 text-base font-bold text-[#082840]">Understand</h3>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Listen to client objectives, review drawings or site conditions in Doha, and assess how the property is used.</p>
</article>
<article class="flex flex-col border border-[#DCE2E8] bg-white p-5">
<div class="flex items-center justify-between">
<span class="tabular-nums bg-[#082840] px-2.5 py-1 text-xs font-bold text-[#C49A35]">02</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check lucide-check-circle-2 h-4 w-4 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m16 9-5.5 5.5L8 12"></path></svg>
</div>
<h3 class="mt-4 text-base font-bold text-[#082840]">Define</h3>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Establish a clear scope of work, material standards, trade boundaries, and transparent quotation terms.</p>
</article>
<article class="flex flex-col border border-[#DCE2E8] bg-white p-5">
<div class="flex items-center justify-between">
<span class="tabular-nums bg-[#082840] px-2.5 py-1 text-xs font-bold text-[#C49A35]">03</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check lucide-check-circle-2 h-4 w-4 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m16 9-5.5 5.5L8 12"></path></svg>
</div>
<h3 class="mt-4 text-base font-bold text-[#082840]">Plan</h3>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Sequence civil, MEP, waterproofing, and finishing crews, schedule deliveries, and prepare site safety controls.</p>
</article>
<article class="flex flex-col border border-[#DCE2E8] bg-white p-5">
<div class="flex items-center justify-between">
<span class="tabular-nums bg-[#082840] px-2.5 py-1 text-xs font-bold text-[#C49A35]">04</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check lucide-check-circle-2 h-4 w-4 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m16 9-5.5 5.5L8 12"></path></svg>
</div>
<h3 class="mt-4 text-base font-bold text-[#082840]">Execute</h3>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Deliver coordinated site execution under active supervision with in-progress checks and tidy property care.</p>
</article>
<article class="flex flex-col border border-[#DCE2E8] bg-white p-5">
<div class="flex items-center justify-between">
<span class="tabular-nums bg-[#082840] px-2.5 py-1 text-xs font-bold text-[#C49A35]">05</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check lucide-check-circle-2 h-4 w-4 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m16 9-5.5 5.5L8 12"></path></svg>
</div>
<h3 class="mt-4 text-base font-bold text-[#082840]">Review</h3>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Conduct final walkthrough, verify snags and cleanliness, and hand over a dependable, ready-to-use space.</p>
</article>
</div>
</div>
</section>
<section aria-label="Planning a Similar Scope in Doha?" class="relative overflow-hidden bg-[#082840] text-white ">
<div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30">
</div>
<div class="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
<div class="flex flex-col gap-8 border-s-4 border-[#C49A35] ps-6 lg:flex-row lg:items-center lg:justify-between bg-[#061B2C]/60 p-6 sm:p-10">
<div class="max-w-2xl">
<p class="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">START A CONVERSATION</p>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl text-white">Planning a Similar Scope in Doha?</h2>
<p class="mt-3 text-base leading-relaxed text-slate-200">Speak with {{ $settings['companyName'][$lang] }} to review site conditions, timelines, and budget requirements.</p>
</div>
<div class="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
<a href="/en/request-quote" class="inline-flex items-center justify-center gap-2 bg-[#C49A35] px-6 py-3.5 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47]">
<span>Request a Quote</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
<a href="/en/contact" class="inline-flex items-center justify-center gap-2 border px-6 py-3.5 text-sm font-semibold transition-colors border-white/30 text-white hover:border-[#C49A35] hover:text-[#C49A35]">Contact Us</a>
</div>
</div>
</div>
</section>