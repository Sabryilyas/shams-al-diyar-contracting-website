<section class="relative overflow-hidden bg-[#061B2C] text-white">
<div class="absolute inset-0">
<img src="/images/hero/hero-construction-site.jpg" alt="CONTRACTING &amp; MAINTENANCE SERVICES" sizes="100vw" class="object-cover object-center opacity-25" loading="eager" style="position:absolute;inset:0;width:100%;height:100%"/>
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
<span aria-current="page" class="font-semibold text-white">Services</span>
</li>
</ol>
</nav>
<div class="max-w-3xl">
<div class="mb-3.5 flex flex-wrap items-center gap-3 sm:mb-4">
<span class="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
<span aria-hidden="true" class="h-[2px] w-7 bg-[#C49A35]">
</span>SERVICES &amp; TECHNICAL CAPABILITIES</span>
</div>
<h1 class="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">CONTRACTING &amp; MAINTENANCE SERVICES</h1>
<p class="mt-3.5 text-[15px] leading-relaxed text-slate-200 sm:mt-4 sm:text-lg">Twelve core civil, structural, exterior, MEP, and interior finishing services documented in our Company Profile, supported by structured broad-category navigation.</p>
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
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">Confirmed Scope</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">Confirmed Company Profile Services</h2>
<p class="mt-4 text-base leading-relaxed sm:text-[1.0625rem] text-[#485563]">Twelve core services actively offered by {{ $settings['companyName'][$lang] }} in {{ $settings['cityCountry'][$lang] }}.</p>
</div>
<div role="tablist" aria-label="Confirmed Company Profile Services" class="flex flex-wrap gap-2">
<button type="button" role="tab" aria-selected="true" data-category="" class="border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#082840] bg-[#082840] text-white">All ({{ count($published) }})</button>
@foreach($groups as $category=>$entries)
<button type="button" role="tab" aria-selected="false" data-category="{{ $category }}" class="border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors border-[#DCE2E8] bg-[#F4F5F6] text-[#485563] hover:border-[#082840] hover:text-[#082840]">{{ $category }}</button>
@endforeach
</div>
</div>
<div class="mt-12 space-y-12">
@foreach($groups as $category=>$entries)
<div data-group="{{ $category }}">
<div class="mb-6 flex items-center justify-between border-b border-[#DCE2E8] pb-3">
<div class="flex items-center gap-3">
<span aria-hidden="true" class="h-5 w-1 bg-[#C49A35]">
</span>
<h3 class="text-lg font-bold text-[#082840] sm:text-xl">{{ $category }}</h3>
</div>
<span class="tabular-nums text-xs font-bold uppercase tracking-wider text-[#485563]">{{ count($entries) }}</span>
</div>
<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
@foreach($entries as $s)
@include($lang.'.card',['number'=>$s['order']])
@endforeach
</div>
</div>
@endforeach
</div>
</div>
</section>
<section class="border-b border-[#DCE2E8] bg-[#F4F5F6] py-16 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">Confirmed Scope</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">Additional Project Support Works</h2>
<p class="mt-4 text-base leading-relaxed sm:text-[1.0625rem] text-[#485563]">Targeted civil, exterior, and reinstatement works regularly executed alongside our core maintenance and contracting packages.</p>
</div>
<div class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
<article class="flex flex-col border border-[#DCE2E8] bg-white p-6 transition-colors hover:border-[#082840]">
<div class="flex items-center justify-between gap-3">
<div class="flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-grid-3x3 lucide-grid lucide-grid-3-x-3 h-5 w-5" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"></rect><path d="M3 9h18"></path><path d="M3 15h18"></path><path d="M9 3v18"></path><path d="M15 3v18"></path></svg>
</div>
<span class="tabular-nums text-xs font-bold text-[#C49A35]">01</span>
</div>
<h3 class="mt-4 text-lg font-bold text-[#082840]">Paving &amp; Interlock Repairs</h3>
<p class="mt-2 text-sm leading-relaxed text-[#485563]">Re-leveling sunken interlock bays, replacing damaged pavers, resetting kerbstones, and restoring compact sub-base edges.</p>
<div class="mt-auto pt-4">
<a href="/en/request-quote" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Request a Quote</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</article>
<article class="flex flex-col border border-[#DCE2E8] bg-white p-6 transition-colors hover:border-[#082840]">
<div class="flex items-center justify-between gap-3">
<div class="flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hammer h-5 w-5" aria-hidden="true"><path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"></path><path d="m18 15 4-4"></path><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"></path></svg>
</div>
<span class="tabular-nums text-xs font-bold text-[#C49A35]">02</span>
</div>
<h3 class="mt-4 text-lg font-bold text-[#082840]">Minor Concrete Repairs</h3>
<p class="mt-2 text-sm leading-relaxed text-[#485563]">Patching spalled edges, repairing non-structural plinths, steps, equipment pads, and restoring concrete surface integrity.</p>
<div class="mt-auto pt-4">
<a href="/en/request-quote" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Request a Quote</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</article>
<article class="flex flex-col border border-[#DCE2E8] bg-white p-6 transition-colors hover:border-[#082840]">
<div class="flex items-center justify-between gap-3">
<div class="flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-droplets h-5 w-5" aria-hidden="true"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05"></path><path d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"></path></svg>
</div>
<span class="tabular-nums text-xs font-bold text-[#C49A35]">03</span>
</div>
<h3 class="mt-4 text-lg font-bold text-[#082840]">Sealant Replacement</h3>
<p class="mt-2 text-sm leading-relaxed text-[#485563]">Removal of perished joint sealants and re-application of weather-resistant silicone, polyurethane, or wet-area sanitary sealants.</p>
<div class="mt-auto pt-4">
<a href="/en/request-quote" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Request a Quote</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</article>
<article class="flex flex-col border border-[#DCE2E8] bg-white p-6 transition-colors hover:border-[#082840]">
<div class="flex items-center justify-between gap-3">
<div class="flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-paint-roller h-5 w-5" aria-hidden="true"><rect width="16" height="6" x="2" y="2" rx="2"></rect><path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"></path><rect width="4" height="6" x="8" y="16" rx="1"></rect></svg>
</div>
<span class="tabular-nums text-xs font-bold text-[#C49A35]">04</span>
</div>
<h3 class="mt-4 text-lg font-bold text-[#082840]">Interior Refurbishment</h3>
<p class="mt-2 text-sm leading-relaxed text-[#485563]">Targeted wall repairs, repainting, ceiling tile replacement, hardware adjustments, and refreshing occupied or vacant units.</p>
<div class="mt-auto pt-4">
<a href="/en/request-quote" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Request a Quote</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</article>
<article class="flex flex-col border border-[#DCE2E8] bg-white p-6 transition-colors hover:border-[#082840]">
<div class="flex items-center justify-between gap-3">
<div class="flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-wrench h-5 w-5" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"></path></svg>
</div>
<span class="tabular-nums text-xs font-bold text-[#C49A35]">05</span>
</div>
<h3 class="mt-4 text-lg font-bold text-[#082840]">Reinstatement After Maintenance</h3>
<p class="mt-2 text-sm leading-relaxed text-[#485563]">Clean closing, plastering, waterproofing, tiling, and repainting of walls, ceilings, or floors opened during MEP fault repairs.</p>
<div class="mt-auto pt-4">
<a href="/en/request-quote" class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#082840] transition-colors hover:text-[#C49A35]">
<span>Request a Quote</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</article>
<article class="flex flex-col justify-between border border-[#082840] bg-[#082840] p-6 text-white">
<div>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check lucide-check-circle-2 h-7 w-7 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m16 9-5.5 5.5L8 12"></path></svg>
<h3 class="mt-4 text-lg font-bold text-white">Need This Service for Your Property or Site?</h3>
<p class="mt-2 text-sm leading-relaxed text-slate-200">Share your drawings, site location, and scope details to receive a tailored quotation.</p>
</div>
<div class="pt-5">
<a href="/en/request-quote" class="inline-flex w-full items-center justify-center gap-2 bg-[#C49A35] px-4 py-3 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47]">
<span>Request a Quote</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</article>
</div>
</div>
</section>
@if($pending->isNotEmpty())
<section class="bg-white py-16 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">Pending Management Approval</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">Broader Service Categories (Pending Management Approval)</h2>
<p class="mt-4 text-base leading-relaxed sm:text-[1.0625rem] text-[#485563]">These broader category templates organize related trades and are marked pending final management confirmation before being presented as standalone packages.</p>
</div>
<div role="note" class="mt-6 flex items-start gap-3 border border-[#C49A35]/60 border-s-4 border-s-[#C49A35] bg-[#C49A35]/10 p-4 text-sm text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-exclamation-point lucide-alert-circle lucide-circle-alert mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
<div class="flex flex-col gap-1">
<span class="font-bold">Template Category — Pending Management Approval</span>
<span class="text-[#485563]">This broad service category is currently structured as a navigation template awaiting formal management approval. Please review our 12 confirmed Company Profile services or contact us directly to confirm scope availability.</span>
</div>
</div>
<div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
@foreach($pending as $s)
@include($lang.'.card',['number'=>$s['order']])
@endforeach
</div>
</div>
</section>
@endif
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