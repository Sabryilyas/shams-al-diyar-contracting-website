<section class="relative overflow-hidden bg-[#061B2C] text-white">
<div class="absolute inset-0">
<img src="/images/hero/hero-doha-skyline.jpg" alt="{{ $settings['companyName'][$lang] }}" sizes="100vw" class="object-cover object-center opacity-30" loading="eager" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-r from-[#061B2C]/95 via-[#082840]/88 to-[#061B2C]/75 rtl:bg-gradient-to-l">
</div>
</div>
<div aria-hidden="true" class="relative h-1 w-full bg-[#C49A35]">
</div>
<div class="relative mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
<div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
<div class="lg:col-span-7">
<div class="mb-3.5 inline-flex items-center gap-2.5 sm:mb-5 sm:gap-3">
<span aria-hidden="true" class="h-[2px] w-7 bg-[#C49A35] sm:w-8">
</span>
<span class="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C49A35] sm:text-xs sm:tracking-[0.18em]">DOHA, QATAR — ESTABLISHED IN QATAR 2026</span>
</div>
<h1 class="text-3xl font-bold leading-[1.14] tracking-tight text-white sm:text-4xl lg:text-5xl">{{ $settings['contentOverrides']['heroHeadline'][$lang] ?? null }}@if(empty($settings['contentOverrides']['heroHeadline'][$lang]))BUILT ON EXPERIENCE. COMMITTED TO QUALITY.@endif</h1>
<p class="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-200 sm:mt-5 sm:text-lg">{{ $settings['contentOverrides']['heroSubheadline'][$lang] ?? null }}@if(empty($settings['contentOverrides']['heroSubheadline'][$lang])){{ $settings['companyName'][$lang] }} delivers civil construction, structural works, MEP services, waterproofing, interior finishing, and dependable building maintenance in {{ $settings['cityCountry'][$lang] }}—guided by practical construction roots since 2004 in Sri Lanka.@endif</p>
<div class="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
<a href="/en/request-quote" class="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xs bg-[#C49A35] px-6 py-3 text-sm font-bold text-[#061B2C] shadow-md transition-colors hover:bg-[#d3aa47]">
<span>Request a Quote</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
<a href="/en/services" class="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xs border border-white/35 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C49A35] hover:text-[#C49A35]">
<span>Explore Our Services</span>
</a>
</div>
@if($hero=$banner('hero_highlight'))
<div class="mt-8 border-s-4 border-[#C49A35] bg-[#082840]/90 px-4 py-3.5 backdrop-blur-xs">
<div class="flex flex-wrap items-center justify-between gap-3">
<div class="min-w-0">
<p class="text-xs font-bold uppercase tracking-wider text-[#C49A35]">{{ $hero['title'][$lang] }}</p>
<p class="mt-0.5 text-xs text-slate-200 sm:text-sm">{{ $hero['subtitle'][$lang]??'' }}</p>
</div>
@if(!empty($hero['ctaLabel'][$lang]))
<a href="{{ preg_replace('~^/(en|ar)~','/'.$lang,$hero['ctaHref']??'/en/request-quote') }}" class="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#F4D98C] hover:underline">
<span>{{ $hero['ctaLabel'][$lang] }}</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
@endif
</div>
</div>
@endif
</div>
<div class="lg:col-span-5">
<div class="border border-white/15 bg-[#082840]/90 p-5 shadow-2xl sm:p-6">
<div class="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#061B2C]">
<img src="/images/hero/hero-construction-site.jpg" alt="{{ $settings['companyName'][$lang] }}" sizes="(max-width: 1024px) 100vw, 420px" class="object-cover" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#061B2C]/80 via-transparent to-transparent">
</div>
<div class="absolute bottom-3 start-3 end-3 flex items-center justify-between gap-3">
<div class="relative h-12 w-16 shrink-0 border border-white/30 bg-white p-1">
<img src="/images/brand/shams-al-diyar-logo.jpeg" alt="{{ $settings['companyName'][$lang] }}" sizes="64px" class="object-contain" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
</div>
<div class="min-w-0 text-end">
<p class="truncate text-xs font-bold uppercase tracking-wider text-[#C49A35]">BUILT ON EXPERIENCE.</p>
<p class="truncate text-xs text-white">{{ $settings['cityCountry'][$lang] }}</p>
</div>
</div>
</div>
<div class="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3 lg:grid-cols-1">
<div class="flex items-start gap-3">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-check-2 mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M19 3H5"></path><path d="M21 13V5"></path><path d="M21 5a2 2 0 0 0-2-2"></path><path d="M3 19a2 2 0 0 0 2 2"></path><path d="M3 5v14"></path><path d="M5 3a2 2 0 0 0-2 2"></path><path d="m16 19 2 2 4-4"></path><path d="M16 2v3"></path><path d="M3 9h18"></path><path d="M5 21h7.5"></path><path d="M8 2v3"></path></svg>
<div>
<p class="text-[11px] font-bold uppercase tracking-wider text-slate-300">Industry Roots</p>
<p class="text-sm font-semibold text-white">Since 2004 (Sri Lanka)</p>
</div>
</div>
<div class="flex items-start gap-3">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building-complex lucide-building-2 mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M10 12h4"></path><path d="M10 8h4"></path><path d="M14 21v-3a2 2 0 0 0-4 0v3"></path><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"></path><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"></path></svg>
<div>
<p class="text-[11px] font-bold uppercase tracking-wider text-slate-300">Qatar Establishment</p>
<p class="text-sm font-semibold text-white">2026 ({{ $settings['cityCountry'][$lang] }})</p>
</div>
</div>
<div class="flex items-start gap-3">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-check mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="m16 11 2 2 4-4"></path><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
<div>
<p class="text-[11px] font-bold uppercase tracking-wider text-slate-300">Leadership</p>
<p class="text-sm font-semibold text-white">{{ $settings['ownerName'] }} — Owner</p>
</div>
</div>
</div>
<div class="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-slate-300">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>
<span>12 Documented Company Profile Trades — {{ $settings['cityCountry'][$lang] }}</span>
</div>
</div>
</div>
</div>
</div>
</section>
<section class="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
<div class="lg:col-span-5">
<div class="relative">
<div aria-hidden="true" class="absolute -bottom-3 -end-3 h-full w-full border-2 border-[#C49A35]">
</div>
<div class="relative aspect-[4/3] w-full overflow-hidden border border-[#DCE2E8] bg-[#061B2C]">
<img src="/images/about/about-architecture.jpg" alt="A CONSTRUCTION PARTNER BUILT ON EXPERIENCE." sizes="(max-width: 1024px) 100vw, 45vw" class="object-cover" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
</div>
</div>
</div>
<div class="lg:col-span-7">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">WHO WE ARE</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">A CONSTRUCTION PARTNER BUILT ON EXPERIENCE.</h2>
</div>
<p class="mt-5 text-base font-medium leading-relaxed text-[#082840] sm:text-lg">{{ $settings['contentOverrides']['aboutStory'][$lang] ?? null }}@if(empty($settings['contentOverrides']['aboutStory'][$lang])){{ $settings['companyName'][$lang] }} was established in {{ $settings['cityCountry'][$lang] }} in 2026 by Owner {{ $settings['ownerName'] }}, building upon hands-on construction and trade experience that began in Sri Lanka in 2004.@endif</p>
<p class="mt-3.5 text-base leading-relaxed text-[#485563]">We focus on practical engineering execution, transparent scopes, coordinated trades, and respectful care for every property and its occupants—supporting residential, commercial, and operational premises across Qatar.</p>
<div class="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
<div class="border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3.5">
<p class="text-[11px] font-bold uppercase tracking-wider text-[#485563]">Construction Roots</p>
<p class="mt-1 text-sm font-bold text-[#082840]">2004 — Sri Lanka</p>
</div>
<div class="border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3.5">
<p class="text-[11px] font-bold uppercase tracking-wider text-[#485563]">Established in Qatar</p>
<p class="mt-1 text-sm font-bold text-[#082840]">2026 — Doha</p>
</div>
<div class="border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3.5">
<p class="text-[11px] font-bold uppercase tracking-wider text-[#485563]">Owner</p>
<p class="mt-1 text-sm font-bold text-[#082840]">{{ $settings['ownerName'] }}</p>
</div>
<div class="border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3.5">
<p class="text-[11px] font-bold uppercase tracking-wider text-[#485563]">Head Office</p>
<p class="mt-1 text-sm font-bold text-[#082840]">Street 652, {{ $settings['cityCountry'][$lang] }}</p>
</div>
</div>
<div class="mt-7">
<a href="/en/about" class="inline-flex items-center gap-2 border-b-2 border-[#C49A35] bg-[#082840] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]">
<span>Read Our Full Story</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</div>
</div>
</div>
</section>
<section class="bg-[#F4F5F6] py-16 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">OUR CAPABILITIES</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">PRACTICAL CONTRACTING &amp; MAINTENANCE SERVICES</h2>
<p class="mt-4 text-base leading-relaxed sm:text-[1.0625rem] text-[#485563]">From structural concrete, masonry, and steel works to waterproofing, MEP installations, and bespoke interior finishing, our twelve core trades work together under coordinated site supervision.</p>
</div>
<a href="/en/services" class="inline-flex shrink-0 items-center gap-2 border border-[#082840] bg-white px-5 py-3 text-sm font-bold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white">
<span>View All Services</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
<div class="mt-10">
<div class="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
<h3 class="text-sm font-bold uppercase tracking-wider text-[#082840]">Broad Service Categories (Structured Templates)</h3>
<p class="text-xs text-[#485563]">High-level service groupings are structured below for navigation and are subject to final management confirmation alongside our 12 documented profile trades.</p>
</div>
<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
<a href="/en/services/general-contracting" class="group flex flex-col justify-between border border-[#DCE2E8] bg-white p-5 transition-colors hover:border-[#082840]">
<div>
<div class="flex items-start justify-between gap-3">
<span class="inline-flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clipboard-check h-5 w-5" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="m9 14 2 2 4-4"></path></svg>
</span>
<span class="border border-[#C49A35]/60 bg-[#C49A35]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#082840]">Pending Management Approval</span>
</div>
<h4 class="mt-4 text-base font-bold text-[#082840] group-hover:text-[#C49A35]">General Contracting</h4>
<p class="mt-1.5 text-xs leading-relaxed text-[#485563]">Unified coordination across civil, structural, MEP, and finishing packages.</p>
</div>
<p class="mt-3 border-t border-[#F4F5F6] pt-2.5 text-[11px] font-semibold text-[#082840]">Covers multi-trade execution across all 12 core services</p>
</a>
<a href="/en/services/civil-construction" class="group flex flex-col justify-between border border-[#DCE2E8] bg-white p-5 transition-colors hover:border-[#082840]">
<div>
<div class="flex items-start justify-between gap-3">
<span class="inline-flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building-complex lucide-building-2 h-5 w-5" aria-hidden="true"><path d="M10 12h4"></path><path d="M10 8h4"></path><path d="M14 21v-3a2 2 0 0 0-4 0v3"></path><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"></path><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"></path></svg>
</span>
<span class="border border-[#C49A35]/60 bg-[#C49A35]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#082840]">Pending Management Approval</span>
</div>
<h4 class="mt-4 text-base font-bold text-[#082840] group-hover:text-[#C49A35]">Civil Construction</h4>
<p class="mt-1.5 text-xs leading-relaxed text-[#485563]">Building construction, masonry, plastering, steel works, and shuttering carpentry.</p>
</div>
<p class="mt-3 border-t border-[#F4F5F6] pt-2.5 text-[11px] font-semibold text-[#082840]">Building Construction, Masonry, Steel &amp; Shuttering</p>
</a>
<a href="/en/services/renovation-and-fit-out" class="group flex flex-col justify-between border border-[#DCE2E8] bg-white p-5 transition-colors hover:border-[#082840]">
<div>
<div class="flex items-start justify-between gap-3">
<span class="inline-flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layers lucide-layers-3 h-5 w-5" aria-hidden="true"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path></svg>
</span>
<span class="border border-[#C49A35]/60 bg-[#C49A35]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#082840]">Pending Management Approval</span>
</div>
<h4 class="mt-4 text-base font-bold text-[#082840] group-hover:text-[#C49A35]">Renovation &amp; Fit-Out</h4>
<p class="mt-1.5 text-xs leading-relaxed text-[#485563]">Gypsum partitions, painting, tiling, waterproofing, and custom furniture carpentry.</p>
</div>
<p class="mt-3 border-t border-[#F4F5F6] pt-2.5 text-[11px] font-semibold text-[#082840]">Gypsum, Painting &amp; Tiles, Joinery Carpentry</p>
</a>
<a href="/en/services/mep-works" class="group flex flex-col justify-between border border-[#DCE2E8] bg-white p-5 transition-colors hover:border-[#082840]">
<div>
<div class="flex items-start justify-between gap-3">
<span class="inline-flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-zap h-5 w-5" aria-hidden="true"><path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"></path></svg>
</span>
<span class="border border-[#C49A35]/60 bg-[#C49A35]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#082840]">Pending Management Approval</span>
</div>
<h4 class="mt-4 text-base font-bold text-[#082840] group-hover:text-[#C49A35]">MEP Works</h4>
<p class="mt-1.5 text-xs leading-relaxed text-[#485563]">Coordinated electrical installations, plumbing networks, testing, and commissioning.</p>
</div>
<p class="mt-3 border-t border-[#F4F5F6] pt-2.5 text-[11px] font-semibold text-[#082840]">Electrical Works &amp; Plumbing Works</p>
</a>
<a href="/en/services/facility-maintenance" class="group flex flex-col justify-between border border-[#DCE2E8] bg-white p-5 transition-colors hover:border-[#082840]">
<div>
<div class="flex items-start justify-between gap-3">
<span class="inline-flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-wrench h-5 w-5" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"></path></svg>
</span>
<span class="border border-[#C49A35]/60 bg-[#C49A35]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#082840]">Pending Management Approval</span>
</div>
<h4 class="mt-4 text-base font-bold text-[#082840] group-hover:text-[#C49A35]">Facility Maintenance</h4>
<p class="mt-1.5 text-xs leading-relaxed text-[#485563]">Preventive and corrective civil, waterproofing, and MEP upkeep for active properties.</p>
</div>
<p class="mt-3 border-t border-[#F4F5F6] pt-2.5 text-[11px] font-semibold text-[#082840]">Building Maintenance, Waterproofing &amp; Support Works</p>
</a>
<a href="/en/services/cleaning-and-manpower-supply" class="group flex flex-col justify-between border border-[#DCE2E8] bg-white p-5 transition-colors hover:border-[#082840]">
<div>
<div class="flex items-start justify-between gap-3">
<span class="inline-flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sparkles lucide-stars h-5 w-5" aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path><path d="M20 2v4"></path><path d="M22 4h-4"></path><circle cx="4" cy="20" r="2"></circle></svg>
</span>
<span class="border border-[#C49A35]/60 bg-[#C49A35]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#082840]">Pending Management Approval</span>
</div>
<h4 class="mt-4 text-base font-bold text-[#082840] group-hover:text-[#C49A35]">Cleaning &amp; Manpower Supply</h4>
<p class="mt-1.5 text-xs leading-relaxed text-[#485563]">Post-construction handover cleaning and trade support pending licensing confirmation.</p>
</div>
<p class="mt-3 border-t border-[#F4F5F6] pt-2.5 text-[11px] font-semibold text-[#082840]">Template awaiting formal management licensing approval</p>
</a>
</div>
</div>
<div class="mt-12">
<div class="mb-5 flex items-center justify-between border-b border-[#DCE2E8] pb-3">
<h3 class="text-sm font-bold uppercase tracking-wider text-[#082840]">{{ count($published) }} Documented Company Profile Services</h3>
<span class="tabular-nums bg-[#082840] px-2.5 py-0.5 text-xs font-bold text-[#C49A35]">{{ count($published) }}</span>
</div>
<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
@foreach($published as $s)
@include($lang.'.card',['number'=>$s['order']])
@endforeach
</div>
</div>
<div class="mt-12 border border-[#DCE2E8] bg-white p-6 sm:p-8">
<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
<div>
<h3 class="text-base font-bold text-[#082840]">Additional Project Support Works</h3>
<p class="mt-1 text-xs text-[#485563]">Targeted civil, exterior, and reinstatement works regularly executed alongside our core maintenance and contracting packages.</p>
</div>
<a href="/en/request-quote" class="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] hover:text-[#C49A35]">
<span>Request a Quote</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
<div class="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
<div class="border-s-2 border-[#C49A35] bg-[#F4F5F6] p-3.5">
<div class="mb-2 flex items-center gap-2 text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-grid-3x3 lucide-grid lucide-grid-3-x-3 h-4 w-4 text-[#C49A35]" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"></rect><path d="M3 9h18"></path><path d="M3 15h18"></path><path d="M9 3v18"></path><path d="M15 3v18"></path></svg>
<h4 class="text-xs font-bold">Paving &amp; Interlock Repairs</h4>
</div>
<p class="text-[11px] leading-relaxed text-[#485563]">Re-leveling sunken interlock bays, replacing damaged pavers, resetting kerbstones, and restoring compact sub-base edges.</p>
</div>
<div class="border-s-2 border-[#C49A35] bg-[#F4F5F6] p-3.5">
<div class="mb-2 flex items-center gap-2 text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hammer h-4 w-4 text-[#C49A35]" aria-hidden="true"><path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"></path><path d="m18 15 4-4"></path><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"></path></svg>
<h4 class="text-xs font-bold">Minor Concrete Repairs</h4>
</div>
<p class="text-[11px] leading-relaxed text-[#485563]">Patching spalled edges, repairing non-structural plinths, steps, equipment pads, and restoring concrete surface integrity.</p>
</div>
<div class="border-s-2 border-[#C49A35] bg-[#F4F5F6] p-3.5">
<div class="mb-2 flex items-center gap-2 text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-droplets h-4 w-4 text-[#C49A35]" aria-hidden="true"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05"></path><path d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"></path></svg>
<h4 class="text-xs font-bold">Sealant Replacement</h4>
</div>
<p class="text-[11px] leading-relaxed text-[#485563]">Removal of perished joint sealants and re-application of weather-resistant silicone, polyurethane, or wet-area sanitary sealants.</p>
</div>
<div class="border-s-2 border-[#C49A35] bg-[#F4F5F6] p-3.5">
<div class="mb-2 flex items-center gap-2 text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-paint-roller h-4 w-4 text-[#C49A35]" aria-hidden="true"><rect width="16" height="6" x="2" y="2" rx="2"></rect><path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"></path><rect width="4" height="6" x="8" y="16" rx="1"></rect></svg>
<h4 class="text-xs font-bold">Interior Refurbishment</h4>
</div>
<p class="text-[11px] leading-relaxed text-[#485563]">Targeted wall repairs, repainting, ceiling tile replacement, hardware adjustments, and refreshing occupied or vacant units.</p>
</div>
<div class="border-s-2 border-[#C49A35] bg-[#F4F5F6] p-3.5">
<div class="mb-2 flex items-center gap-2 text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-wrench h-4 w-4 text-[#C49A35]" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"></path></svg>
<h4 class="text-xs font-bold">Reinstatement After Maintenance</h4>
</div>
<p class="text-[11px] leading-relaxed text-[#485563]">Clean closing, plastering, waterproofing, tiling, and repainting of walls, ceilings, or floors opened during MEP fault repairs.</p>
</div>
</div>
</div>
</div>
</section>
<section class="relative overflow-hidden bg-[#082840] py-16 text-white sm:py-20">
<div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-architectural-grid opacity-25">
</div>
<div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">OUR APPROACH TO DELIVERY</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-white">WHY CHOOSE SHAMS AL DIYAR</h2>
<p class="mt-4 text-base leading-relaxed sm:text-[1.0625rem] text-slate-200">Clients rely on disciplined site coordination, honest scope definition, and workmanship built for lasting daily performance.</p>
</div>
<div class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
<div class="flex flex-col border border-white/15 bg-[#061B2C]/80 p-6 transition-colors hover:border-[#C49A35]">
<div class="mb-4 flex items-center justify-between">
<span class="inline-flex h-10 w-10 items-center justify-center border border-[#C49A35]/40 bg-[#C49A35]/10 text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-compass h-5 w-5" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"></path></svg>
</span>
<span class="tabular-nums text-xs font-bold text-slate-400">01</span>
</div>
<h3 class="text-base font-bold text-white">Practical Solutions</h3>
<p class="mt-2 text-sm leading-relaxed text-slate-300">Site-tested construction and maintenance methods selected to solve real building conditions efficiently.</p>
</div>
<div class="flex flex-col border border-white/15 bg-[#061B2C]/80 p-6 transition-colors hover:border-[#C49A35]">
<div class="mb-4 flex items-center justify-between">
<span class="inline-flex h-10 w-10 items-center justify-center border border-[#C49A35]/40 bg-[#C49A35]/10 text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-check-corner lucide-file-check-2 h-5 w-5" aria-hidden="true"><path d="M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="m14 20 2 2 4-4"></path></svg>
</span>
<span class="tabular-nums text-xs font-bold text-slate-400">02</span>
</div>
<h3 class="text-base font-bold text-white">Clear Scopes</h3>
<p class="mt-2 text-sm leading-relaxed text-slate-300">Well-defined deliverables, materials, and sequencing agreed upfront before mobilization begins.</p>
</div>
<div class="flex flex-col border border-white/15 bg-[#061B2C]/80 p-6 transition-colors hover:border-[#C49A35]">
<div class="mb-4 flex items-center justify-between">
<span class="inline-flex h-10 w-10 items-center justify-center border border-[#C49A35]/40 bg-[#C49A35]/10 text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layers lucide-layers-3 h-5 w-5" aria-hidden="true"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path></svg>
</span>
<span class="tabular-nums text-xs font-bold text-slate-400">03</span>
</div>
<h3 class="text-base font-bold text-white">Coordinated Execution</h3>
<p class="mt-2 text-sm leading-relaxed text-slate-300">Seamless alignment across civil, structural, MEP, waterproofing, and finishing trades on site.</p>
</div>
<div class="flex flex-col border border-white/15 bg-[#061B2C]/80 p-6 transition-colors hover:border-[#C49A35]">
<div class="mb-4 flex items-center justify-between">
<span class="inline-flex h-10 w-10 items-center justify-center border border-[#C49A35]/40 bg-[#C49A35]/10 text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-award h-5 w-5" aria-hidden="true"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path><circle cx="12" cy="8" r="6"></circle></svg>
</span>
<span class="tabular-nums text-xs font-bold text-slate-400">04</span>
</div>
<h3 class="text-base font-bold text-white">Disciplined Workmanship</h3>
<p class="mt-2 text-sm leading-relaxed text-slate-300">Careful attention to plumb lines, surface preparation, waterproofing details, and finishing tolerances.</p>
</div>
<div class="flex flex-col border border-white/15 bg-[#061B2C]/80 p-6 transition-colors hover:border-[#C49A35]">
<div class="mb-4 flex items-center justify-between">
<span class="inline-flex h-10 w-10 items-center justify-center border border-[#C49A35]/40 bg-[#C49A35]/10 text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building-complex lucide-building-2 h-5 w-5" aria-hidden="true"><path d="M10 12h4"></path><path d="M10 8h4"></path><path d="M14 21v-3a2 2 0 0 0-4 0v3"></path><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"></path><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"></path></svg>
</span>
<span class="tabular-nums text-xs font-bold text-slate-400">05</span>
</div>
<h3 class="text-base font-bold text-white">Property &amp; Occupant Care</h3>
<p class="mt-2 text-sm leading-relaxed text-slate-300">Respectful housekeeping, surface protection, and minimal disruption around active homes and workplaces.</p>
</div>
<div class="flex flex-col border border-white/15 bg-[#061B2C]/80 p-6 transition-colors hover:border-[#C49A35]">
<div class="mb-4 flex items-center justify-between">
<span class="inline-flex h-10 w-10 items-center justify-center border border-[#C49A35]/40 bg-[#C49A35]/10 text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square h-5 w-5" aria-hidden="true"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path></svg>
</span>
<span class="tabular-nums text-xs font-bold text-slate-400">06</span>
</div>
<h3 class="text-base font-bold text-white">Direct Communication</h3>
<p class="mt-2 text-sm leading-relaxed text-slate-300">Responsive site updates and straightforward coordination directly with management and supervisors.</p>
</div>
<div class="flex flex-col border border-white/15 bg-[#061B2C]/80 p-6 transition-colors hover:border-[#C49A35]">
<div class="mb-4 flex items-center justify-between">
<span class="inline-flex h-10 w-10 items-center justify-center border border-[#C49A35]/40 bg-[#C49A35]/10 text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check h-5 w-5" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>
</span>
<span class="tabular-nums text-xs font-bold text-slate-400">07</span>
</div>
<h3 class="text-base font-bold text-white">Site Safety Focus</h3>
<p class="mt-2 text-sm leading-relaxed text-slate-300">Organized work zones, proper PPE usage, and safe handling of tools, scaffolding, and electrical systems.</p>
</div>
</div>
</div>
</section>
<section class="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">PORTFOLIO &amp; SITE WORK</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">PROJECTS &amp; EXECUTION RECORD</h2>
<p class="mt-4 text-base leading-relaxed sm:text-[1.0625rem] text-[#485563]">Verified Doha project case studies and photographic documentation will be published here as completed works are approved by management.</p>
</div>
<div role="tablist" aria-label="PROJECTS &amp; EXECUTION RECORD" class="flex flex-wrap gap-2">
<button type="button" role="tab" aria-selected="true" data-filter="all" class="border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#082840] bg-[#082840] text-white">All</button>
<button type="button" role="tab" aria-selected="false" data-filter="ongoing" class="border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]">Ongoing</button>
<button type="button" role="tab" aria-selected="false" data-filter="completed" class="border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]">Completed</button>
<button type="button" role="tab" aria-selected="false" data-filter="upcoming" class="border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]">Upcoming</button>
</div>
</div>
@if(count($data['projects']))
@include('projects-grid')
@else
<div class="mt-10 border border-[#DCE2E8] bg-[#F4F5F6] p-8 sm:p-12">
<div class="mx-auto flex max-w-2xl flex-col items-center text-center">
<div class="mb-4 flex h-14 w-14 items-center justify-center border border-[#C49A35] bg-white text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-folder-kanban h-7 w-7 text-[#C49A35]" aria-hidden="true"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2"></path><path d="M8 10v4"></path><path d="M12 10v2"></path><path d="M16 10v6"></path></svg>
</div>
<h3 class="text-xl font-bold text-[#082840]">Project Portfolio Ready for Verified Case Studies</h3>
<p class="mt-3 text-sm leading-relaxed text-[#485563] sm:text-base">{{ $settings['companyName'][$lang] }} publishes only genuine, client-approved project records. Our portfolio is ready to display ongoing and completed works in Qatar—meanwhile, speak with our team about your upcoming build, fit-out, or maintenance requirement.</p>
<div class="mt-7 flex flex-wrap justify-center gap-3.5">
<a href="/en/request-quote" class="inline-flex items-center gap-2 border-b-2 border-[#C49A35] bg-[#082840] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]">
<span>Enquire About Your Project</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
<a href="/en/projects" class="inline-flex items-center gap-2 border border-[#082840] bg-white px-6 py-3 text-sm font-bold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white">
<span>Visit Projects Portfolio</span>
</a>
</div>
</div>
</div>
@endif
</div>
</section>
<section class="bg-[#F4F5F6] py-16 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">TARGET SECTORS</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">INDUSTRIES WE AIM TO SERVE</h2>
<p class="mt-4 text-base leading-relaxed sm:text-[1.0625rem] text-[#485563]">Our trade capabilities are structured to support residential, commercial, industrial, and institutional properties across Doha.</p>
</div>
<a href="/en/industries" class="inline-flex shrink-0 items-center gap-2 border border-[#082840] bg-white px-5 py-3 text-sm font-bold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white">
<span>Explore Target Industries</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
<div class="mt-6 flex items-start gap-2.5 border-s-4 border-[#C49A35] bg-white px-4 py-3 text-xs text-[#485563]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-info mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
<span>Sectors shown represent intended service markets aligned with our 12 core capabilities, pending sector-specific project documentation.</span>
</div>
<div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
<article class="group flex h-full flex-col border border-[#DCE2E8] bg-white transition-all duration-200 hover:border-[#082840] hover:shadow-md">
<div class="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2C]">
<img src="/images/industries/residential.jpg" alt="Residential &amp; Villas" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" class="object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#061B2C]/80 via-[#061B2C]/20 to-transparent">
</div>
<div class="absolute bottom-3 start-3 flex items-center gap-2 bg-[#061B2C]/90 px-2.5 py-1.5 text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-house lucide-home h-4 w-4 text-[#C49A35]" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
<span class="text-xs font-bold">Residential &amp; Villas</span>
</div>
</div>
<div class="flex flex-1 flex-col p-5">
<p class="text-sm leading-relaxed text-[#485563]">Target service sector for private villas, residential compounds, and apartment upgrades with clean finishing and reliable upkeep.</p>
<ul class="mt-4 space-y-1.5 border-t border-[#F4F5F6] pt-3.5 text-xs text-[#485563]">
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Villa construction &amp; extensions</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Roof waterproofing &amp; parking shades</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Turnkey interior finishing</span>
</li>
</ul>
<div class="mt-auto pt-4">
<a href="/en/industries#residential-villas-compounds" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Learn More</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</div>
</article>
<article class="group flex h-full flex-col border border-[#DCE2E8] bg-white transition-all duration-200 hover:border-[#082840] hover:shadow-md">
<div class="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2C]">
<img src="/images/industries/commercial.jpg" alt="Commercial Buildings" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" class="object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#061B2C]/80 via-[#061B2C]/20 to-transparent">
</div>
<div class="absolute bottom-3 start-3 flex items-center gap-2 bg-[#061B2C]/90 px-2.5 py-1.5 text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building h-4 w-4 text-[#C49A35]" aria-hidden="true"><path d="M12 10h.01"></path><path d="M12 14h.01"></path><path d="M12 6h.01"></path><path d="M16 10h.01"></path><path d="M16 14h.01"></path><path d="M16 6h.01"></path><path d="M8 10h.01"></path><path d="M8 14h.01"></path><path d="M8 6h.01"></path><path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"></path><rect x="4" y="2" width="16" height="20" rx="2"></rect></svg>
<span class="text-xs font-bold">Commercial Buildings</span>
</div>
</div>
<div class="flex flex-1 flex-col p-5">
<p class="text-sm leading-relaxed text-[#485563]">Intended sector coverage for multi-tenant commercial premises, showrooms, and mixed-use properties requiring durable execution.</p>
<ul class="mt-4 space-y-1.5 border-t border-[#F4F5F6] pt-3.5 text-xs text-[#485563]">
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Civil &amp; MEP fit-out coordination</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Car parking works &amp; facade upkeep</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Scheduled building maintenance</span>
</li>
</ul>
<div class="mt-auto pt-4">
<a href="/en/industries#commercial-buildings" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Learn More</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</div>
</article>
<article class="group flex h-full flex-col border border-[#DCE2E8] bg-white transition-all duration-200 hover:border-[#082840] hover:shadow-md">
<div class="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2C]">
<img src="/images/industries/hospitality.jpg" alt="Hospitality &amp; Leisure" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" class="object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#061B2C]/80 via-[#061B2C]/20 to-transparent">
</div>
<div class="absolute bottom-3 start-3 flex items-center gap-2 bg-[#061B2C]/90 px-2.5 py-1.5 text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hotel h-4 w-4 text-[#C49A35]" aria-hidden="true"><path d="M10 22v-6.57"></path><path d="M12 11h.01"></path><path d="M12 7h.01"></path><path d="M14 15.43V22"></path><path d="M15 16a5 5 0 0 0-6 0"></path><path d="M16 11h.01"></path><path d="M16 7h.01"></path><path d="M8 11h.01"></path><path d="M8 7h.01"></path><rect x="4" y="2" width="16" height="20" rx="2"></rect></svg>
<span class="text-xs font-bold">Hospitality &amp; Leisure</span>
</div>
</div>
<div class="flex flex-1 flex-col p-5">
<p class="text-sm leading-relaxed text-[#485563]">Intended sector focus for guestroom refurbishments, acoustic gypsum partitioning, custom joinery, and quiet maintenance.</p>
<ul class="mt-4 space-y-1.5 border-t border-[#F4F5F6] pt-3.5 text-xs text-[#485563]">
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Bespoke furniture carpentry</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Wet-area waterproofing</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Unit painting &amp; tiling</span>
</li>
</ul>
<div class="mt-auto pt-4">
<a href="/en/industries#hospitality-hotels" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Learn More</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</div>
</article>
<article class="group flex h-full flex-col border border-[#DCE2E8] bg-white transition-all duration-200 hover:border-[#082840] hover:shadow-md">
<div class="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2C]">
<img src="/images/industries/retail.jpg" alt="Retail &amp; Showrooms" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" class="object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#061B2C]/80 via-[#061B2C]/20 to-transparent">
</div>
<div class="absolute bottom-3 start-3 flex items-center gap-2 bg-[#061B2C]/90 px-2.5 py-1.5 text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-store h-4 w-4 text-[#C49A35]" aria-hidden="true"><path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"></path><path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"></path><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"></path></svg>
<span class="text-xs font-bold">Retail &amp; Showrooms</span>
</div>
</div>
<div class="flex flex-1 flex-col p-5">
<p class="text-sm leading-relaxed text-[#485563]">Intended market for retail interiors, feature ceilings, porcelain flooring, lighting fit-outs, and timely handover.</p>
<ul class="mt-4 space-y-1.5 border-t border-[#F4F5F6] pt-3.5 text-xs text-[#485563]">
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Gypsum ceilings &amp; partitions</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Porcelain &amp; marble tiling</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Custom display joinery</span>
</li>
</ul>
<div class="mt-auto pt-4">
<a href="/en/industries#retail-showrooms" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Learn More</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</div>
</article>
<article class="group flex h-full flex-col border border-[#DCE2E8] bg-white transition-all duration-200 hover:border-[#082840] hover:shadow-md">
<div class="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2C]">
<img src="/images/industries/industrial.jpg" alt="Industrial Facilities" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" class="object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#061B2C]/80 via-[#061B2C]/20 to-transparent">
</div>
<div class="absolute bottom-3 start-3 flex items-center gap-2 bg-[#061B2C]/90 px-2.5 py-1.5 text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-factory h-4 w-4 text-[#C49A35]" aria-hidden="true"><path d="M12 16h.01"></path><path d="M16 16h.01"></path><path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"></path><path d="M8 16h.01"></path></svg>
<span class="text-xs font-bold">Industrial Facilities</span>
</div>
</div>
<div class="flex flex-1 flex-col p-5">
<p class="text-sm leading-relaxed text-[#485563]">Intended market for heavy-duty civil foundations, steel &amp; metal works, protective coatings, and utility plumbing/electrical.</p>
<ul class="mt-4 space-y-1.5 border-t border-[#F4F5F6] pt-3.5 text-xs text-[#485563]">
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Steel &amp; metal fabrication</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Electrical &amp; plumbing works</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Disciplined site safety</span>
</li>
</ul>
<div class="mt-auto pt-4">
<a href="/en/industries#industrial-facilities" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Learn More</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</div>
</article>
<article class="group flex h-full flex-col border border-[#DCE2E8] bg-white transition-all duration-200 hover:border-[#082840] hover:shadow-md">
<div class="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2C]">
<img src="/images/industries/warehouses.jpg" alt="Warehouses &amp; Logistics" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" class="object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#061B2C]/80 via-[#061B2C]/20 to-transparent">
</div>
<div class="absolute bottom-3 start-3 flex items-center gap-2 bg-[#061B2C]/90 px-2.5 py-1.5 text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-warehouse h-4 w-4 text-[#C49A35]" aria-hidden="true"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"></path><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"></path><path d="M6 13h12"></path><path d="M6 17h12"></path></svg>
<span class="text-xs font-bold">Warehouses &amp; Logistics</span>
</div>
</div>
<div class="flex flex-1 flex-col p-5">
<p class="text-sm leading-relaxed text-[#485563]">Intended sector for warehouse civil repairs, steel mezzanines, parking canopies, roof waterproofing, and upkeep.</p>
<ul class="mt-4 space-y-1.5 border-t border-[#F4F5F6] pt-3.5 text-xs text-[#485563]">
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Steel works &amp; metal partitions</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Roof waterproofing</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Car &amp; fleet parking works</span>
</li>
</ul>
<div class="mt-auto pt-4">
<a href="/en/industries#warehouses-logistics" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Learn More</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</div>
</article>
<article class="group flex h-full flex-col border border-[#DCE2E8] bg-white transition-all duration-200 hover:border-[#082840] hover:shadow-md">
<div class="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2C]">
<img src="/images/industries/offices.jpg" alt="Corporate Offices" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" class="object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#061B2C]/80 via-[#061B2C]/20 to-transparent">
</div>
<div class="absolute bottom-3 start-3 flex items-center gap-2 bg-[#061B2C]/90 px-2.5 py-1.5 text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-briefcase h-4 w-4 text-[#C49A35]" aria-hidden="true"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
<span class="text-xs font-bold">Corporate Offices</span>
</div>
</div>
<div class="flex flex-1 flex-col p-5">
<p class="text-sm leading-relaxed text-[#485563]">Intended sector for executive workspaces featuring gypsum partitions, suspended ceilings, MEP distribution, and office carpentry.</p>
<ul class="mt-4 space-y-1.5 border-t border-[#F4F5F6] pt-3.5 text-xs text-[#485563]">
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Gypsum &amp; acoustic partitions</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Electrical &amp; lighting installation</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Workstation &amp; reception carpentry</span>
</li>
</ul>
<div class="mt-auto pt-4">
<a href="/en/industries#corporate-offices" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Learn More</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</div>
</article>
<article class="group flex h-full flex-col border border-[#DCE2E8] bg-white transition-all duration-200 hover:border-[#082840] hover:shadow-md">
<div class="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2C]">
<img src="/images/industries/education-healthcare.jpg" alt="Education &amp; Healthcare" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" class="object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#061B2C]/80 via-[#061B2C]/20 to-transparent">
</div>
<div class="absolute bottom-3 start-3 flex items-center gap-2 bg-[#061B2C]/90 px-2.5 py-1.5 text-white">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart-pulse h-4 w-4 text-[#C49A35]" aria-hidden="true"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"></path></svg>
<span class="text-xs font-bold">Education &amp; Healthcare</span>
</div>
</div>
<div class="flex flex-1 flex-col p-5">
<p class="text-sm leading-relaxed text-[#485563]">Intended market requiring clean finishes, reliable plumbing and electrical systems, and attentive building maintenance.</p>
<ul class="mt-4 space-y-1.5 border-t border-[#F4F5F6] pt-3.5 text-xs text-[#485563]">
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Clean painting &amp; tile finishes</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Plumbing &amp; electrical systems</span>
</li>
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Preventive building maintenance</span>
</li>
</ul>
<div class="mt-auto pt-4">
<a href="/en/industries#education-healthcare" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Learn More</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</div>
</article>
</div>
</div>
</section>
<section class="border-y border-[#DCE2E8] bg-white py-16 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
<div class="lg:col-span-6">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">STANDARDS &amp; SITE GOVERNANCE</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">QUALITY WORKMANSHIP. RESPONSIBLE EXECUTION.</h2>
<p class="mt-4 text-base leading-relaxed sm:text-[1.0625rem] text-[#485563]">Every stage of work—from setting out and material inspection to flood testing and final handover—is governed by practical quality checks and disciplined site safety.</p>
</div>
<ul class="mt-7 space-y-3.5">
<li class="flex items-start gap-3 border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3 text-sm font-medium text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check lucide-check-circle-2 mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m16 9-5.5 5.5L8 12"></path></svg>
<span>Material verification and clean surface preparation prior to installation</span>
</li>
<li class="flex items-start gap-3 border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3 text-sm font-medium text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check lucide-check-circle-2 mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m16 9-5.5 5.5L8 12"></path></svg>
<span>Stage-by-stage workmanship checks across civil, MEP, and finishing works</span>
</li>
<li class="flex items-start gap-3 border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3 text-sm font-medium text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check lucide-check-circle-2 mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m16 9-5.5 5.5L8 12"></path></svg>
<span>Organized site housekeeping, PPE compliance, and protection of existing property</span>
</li>
<li class="flex items-start gap-3 border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3 text-sm font-medium text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check lucide-check-circle-2 mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m16 9-5.5 5.5L8 12"></path></svg>
<span>Formal licensing and certification documents managed transparently as issued</span>
</li>
</ul>
<div class="mt-8">
<a href="/en/quality-safety" class="inline-flex items-center gap-2 border-b-2 border-[#C49A35] bg-[#082840] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]">
<span>Quality &amp; Safety Standards</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</div>
<div class="lg:col-span-6">
<div class="relative border border-[#DCE2E8] bg-[#061B2C] p-3">
<div class="relative aspect-[16/11] w-full overflow-hidden">
<img src="/images/quality/quality-inspection.jpg" alt="QUALITY WORKMANSHIP. RESPONSIBLE EXECUTION." sizes="(max-width: 1024px) 100vw, 50vw" class="object-cover" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#061B2C]/70 via-transparent to-transparent">
</div>
</div>
<div class="mt-3 flex items-center justify-between gap-3 bg-[#082840] px-4 py-3 text-xs text-white">
<div class="flex items-center gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>
<span class="font-semibold">Stage-by-Stage Site Inspection &amp; HSE Discipline</span>
</div>
<span class="hidden font-bold uppercase tracking-wider text-[#C49A35] sm:inline">{{ $settings['cityCountry'][$lang] }}</span>
</div>
</div>
</div>
</div>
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
<div class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
<div class="flex flex-col border border-[#DCE2E8] border-t-4 border-t-[#C49A35] bg-white p-5">
<span class="tabular-nums text-2xl font-bold text-[#C49A35]">01</span>
<h3 class="mt-2 text-lg font-bold text-[#082840]">Understand</h3>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Listen to client objectives, review drawings or site conditions in Doha, and assess how the property is used.</p>
<ul class="mt-auto space-y-1.5 border-t border-[#F4F5F6] pt-4 text-[11px] font-medium text-[#082840]">
<li class="flex items-start gap-1.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Site inspection &amp; measurements</span>
</li>
<li class="flex items-start gap-1.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Review of drawings &amp; access constraints</span>
</li>
</ul>
</div>
<div class="flex flex-col border border-[#DCE2E8] border-t-4 border-t-[#C49A35] bg-white p-5">
<span class="tabular-nums text-2xl font-bold text-[#C49A35]">02</span>
<h3 class="mt-2 text-lg font-bold text-[#082840]">Define</h3>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Establish a clear scope of work, material standards, trade boundaries, and transparent quotation terms.</p>
<ul class="mt-auto space-y-1.5 border-t border-[#F4F5F6] pt-4 text-[11px] font-medium text-[#082840]">
<li class="flex items-start gap-1.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Itemized scope definition</span>
</li>
<li class="flex items-start gap-1.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Material &amp; finish specifications</span>
</li>
</ul>
</div>
<div class="flex flex-col border border-[#DCE2E8] border-t-4 border-t-[#C49A35] bg-white p-5">
<span class="tabular-nums text-2xl font-bold text-[#C49A35]">03</span>
<h3 class="mt-2 text-lg font-bold text-[#082840]">Plan</h3>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Sequence civil, MEP, waterproofing, and finishing crews, schedule deliveries, and prepare site safety controls.</p>
<ul class="mt-auto space-y-1.5 border-t border-[#F4F5F6] pt-4 text-[11px] font-medium text-[#082840]">
<li class="flex items-start gap-1.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Trade coordination schedule</span>
</li>
<li class="flex items-start gap-1.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Material procurement &amp; safety briefing</span>
</li>
</ul>
</div>
<div class="flex flex-col border border-[#DCE2E8] border-t-4 border-t-[#C49A35] bg-white p-5">
<span class="tabular-nums text-2xl font-bold text-[#C49A35]">04</span>
<h3 class="mt-2 text-lg font-bold text-[#082840]">Execute</h3>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Deliver coordinated site execution under active supervision with in-progress checks and tidy property care.</p>
<ul class="mt-auto space-y-1.5 border-t border-[#F4F5F6] pt-4 text-[11px] font-medium text-[#082840]">
<li class="flex items-start gap-1.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Supervised multi-trade work</span>
</li>
<li class="flex items-start gap-1.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Stage inspections &amp; quality testing</span>
</li>
</ul>
</div>
<div class="flex flex-col border border-[#DCE2E8] border-t-4 border-t-[#C49A35] bg-white p-5">
<span class="tabular-nums text-2xl font-bold text-[#C49A35]">05</span>
<h3 class="mt-2 text-lg font-bold text-[#082840]">Review</h3>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Conduct final walkthrough, verify snags and cleanliness, and hand over a dependable, ready-to-use space.</p>
<ul class="mt-auto space-y-1.5 border-t border-[#F4F5F6] pt-4 text-[11px] font-medium text-[#082840]">
<li class="flex items-start gap-1.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Client walkthrough &amp; snag closure</span>
</li>
<li class="flex items-start gap-1.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>Clean handover &amp; maintenance guidance</span>
</li>
</ul>
</div>
</div>
</div>
</section>
<section class="border-t border-[#DCE2E8] bg-white py-14 sm:py-16">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="flex flex-col gap-6 border border-[#DCE2E8] bg-[#F4F5F6] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
<div class="flex max-w-2xl items-start gap-4">
<div class="hidden h-12 w-12 shrink-0 items-center justify-center border border-[#C49A35] bg-[#082840] text-[#C49A35] sm:flex">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-briefcase h-6 w-6" aria-hidden="true"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
</div>
<div>
<p class="text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">CAREERS IN DOHA</p>
<h2 class="mt-1.5 text-2xl font-bold text-[#082840] sm:text-3xl">BUILD YOUR CAREER WITH US.</h2>
@if(collect($data['vacancies'])->where('isOpen',true)->isEmpty())
<p class="mt-2.5 text-sm leading-relaxed text-[#485563] sm:text-base">While there are currently no open vacancies listed, skilled engineers, supervisors, and trade technicians are welcome to submit their CV for upcoming Doha projects.</p>
@endif
</div>
</div>
<a href="/en/careers" class="inline-flex shrink-0 items-center justify-center gap-2 border border-[#082840] bg-white px-6 py-3.5 text-sm font-bold text-[#082840] transition-colors hover:bg-[#082840] hover:text-white">
<span>View Careers &amp; Submit CV</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</div>
</section>
@include('testimonials')
<section aria-label="LET&#x27;S BUILD YOUR NEXT STEP." class="relative overflow-hidden bg-[#082840] text-white ">
<div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30">
</div>
<div class="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
<div class="flex flex-col gap-8 border-s-4 border-[#C49A35] ps-6 lg:flex-row lg:items-center lg:justify-between bg-[#061B2C]/60 p-6 sm:p-10">
<div class="max-w-2xl">
<p class="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">START A CONVERSATION</p>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl text-white">LET&#x27;S BUILD YOUR NEXT STEP.</h2>
<p class="mt-3 text-base leading-relaxed text-slate-200">Share your drawings, site requirements, or maintenance scope with our Doha team to receive a practical, clearly structured quotation.</p>
</div>
<div class="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
<a href="/en/request-quote" class="inline-flex items-center justify-center gap-2 bg-[#C49A35] px-6 py-3.5 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47]">
<span>Request a Quotation</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
<a href="/en/contact" class="inline-flex items-center justify-center gap-2 border px-6 py-3.5 text-sm font-semibold transition-colors border-white/30 text-white hover:border-[#C49A35] hover:text-[#C49A35]">Contact Our Office</a>
</div>
</div>
</div>
</section>