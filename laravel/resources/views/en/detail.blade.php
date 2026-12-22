<section class="relative overflow-hidden bg-[#061B2C] text-white">
<div class="absolute inset-0">
<img src="{{ $item['image'] }}" alt="{{ $item['title'][$lang] }}" sizes="100vw" class="object-cover object-center opacity-25" loading="eager" style="position:absolute;inset:0;width:100%;height:100%"/>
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
<a href="/en/services" class="transition-colors text-slate-300 hover:text-[#C49A35]">Services</a>
</li>
<li class="flex items-center gap-1.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right rtl-flip h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>
<span aria-current="page" class="font-semibold text-white">{{ $item['title'][$lang] }}</span>
</li>
</ol>
</nav>
<div class="max-w-3xl">
<div class="mb-3.5 flex flex-wrap items-center gap-3 sm:mb-4">
<span class="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
<span aria-hidden="true" class="h-[2px] w-7 bg-[#C49A35]">
</span>{{ $item['category'][$lang] }}</span>
@if($item['status']==='pending_approval')
<span class="inline-flex items-center border border-[#C49A35]/50 bg-[#C49A35]/15 px-2.5 py-0.5 text-xs font-semibold text-[#F4D98C]">Pending Management Approval</span>
@else
<span class="inline-flex items-center border border-[#C49A35]/50 bg-[#C49A35]/15 px-2.5 py-0.5 text-xs font-semibold text-[#F4D98C]">Confirmed Scope</span>
@endif
</div>
<h1 class="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">{{ $item['title'][$lang] }}</h1>
<p class="mt-3.5 text-[15px] leading-relaxed text-slate-200 sm:mt-4 sm:text-lg">{{ $item['shortDescription'][$lang] }}</p>
<div class="mt-6 sm:mt-7">
<div class="flex flex-wrap items-center gap-3">
<a href="/en/request-quote?service={{ $item['slug'] }}" class="inline-flex items-center gap-2 bg-[#C49A35] px-6 py-3 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47]">
<span>Request a Quotation</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
<a href="/en/services" class="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C49A35] hover:text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-left rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>
<span>Back to All Services</span>
</a>
</div>
</div>
</div>
</div>
</section>
@if($item['status']==='pending_approval')
<section class="border-b border-[#C49A35]/60 bg-[#C49A35]/15 py-6">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div role="alert" class="flex flex-col gap-3 border-s-4 border-s-[#C49A35] bg-white p-5 shadow-xs sm:flex-row sm:items-start">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-triangle-exclamation-point lucide-alert-triangle lucide-triangle-alert mt-0.5 h-6 w-6 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
<div>
<h2 class="text-base font-bold text-[#082840]">Template Category — Pending Management Approval</h2>
<p class="mt-1 text-sm leading-relaxed text-[#485563]">This broad service category is currently structured as a navigation template awaiting formal management approval. Please review our 12 confirmed Company Profile services or contact us directly to confirm scope availability.</p>
</div>
</div>
</div>
</section>
@endif
<section class="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
<div class="lg:col-span-7">
<div class="flex items-center gap-3">
<div class="flex h-10 w-10 items-center justify-center bg-[#082840] text-[#C49A35]">
@include('service-icon',['s'=>$item])
</div>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">Service Overview</span>
</div>
<h2 class="mt-4 text-2xl font-bold text-[#082840] sm:text-3xl">{{ $item['title'][$lang] }}</h2>
<p class="mt-4 text-base leading-relaxed text-[#485563] sm:text-lg">{{ $item['fullDescription'][$lang] }}</p>
<div class="mt-8 border border-[#DCE2E8] bg-[#F4F5F6] p-6 sm:p-7">
<h3 class="text-lg font-bold text-[#082840]">Key Capabilities &amp; Deliverables</h3>
<p class="mt-1 text-xs font-semibold uppercase tracking-wider text-[#485563]">Scope of Work</p>
<ul class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
@foreach($item['deliverables'][$lang]??[] as $line)
<li class="flex items-start gap-2.5 border border-[#DCE2E8] bg-white p-3.5 text-sm text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>{{ $line }}</span>
</li>
@endforeach
</ul>
@if(!empty($item['specifications'][$lang]))
<h3 class="mt-4 font-bold">{{ $lang==='ar'?'المواصفات':'Specifications' }}</h3>
@foreach($item['specifications'][$lang] as $spec)<p>{{ $spec }}</p>@endforeach
@endif
</div>
</div>
<div class="space-y-6 lg:col-span-5">
<div class="relative">
<div aria-hidden="true" class="absolute -bottom-3 -end-3 h-full w-full border-2 border-[#C49A35]">
</div>
<div class="relative aspect-[4/3] w-full overflow-hidden border border-[#DCE2E8] bg-[#061B2C]">
<img src="{{ $item['image'] }}" alt="{{ $item['title'][$lang] }}" sizes="(max-width: 1024px) 100vw, 42vw" class="object-cover" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
</div>
</div>
<div class="border border-[#DCE2E8] border-s-4 border-s-[#082840] bg-[#F4F5F6] p-6">
<div class="flex items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check h-5 w-5 text-[#C49A35]" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>
<h3 class="text-base font-bold text-[#082840]">Quality &amp; Site Safety Considerations</h3>
</div>
<ul class="mt-4 space-y-2.5 text-sm text-[#485563]">
@foreach($extra['safetyNotes'][$lang] as $note)
<li class="flex items-start gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>{{ $note }}</span>
</li>
@endforeach
</ul>
</div>
</div>
</div>
</div>
</section>
<section class="border-b border-[#DCE2E8] bg-[#F4F5F6] py-16 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">{{ $item['category'][$lang] }}</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">Execution Process</h2>
</div>
<div class="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
@foreach($extra['processSteps'] as $step)
<article class="flex flex-col border border-[#DCE2E8] bg-white p-6">
<span class="tabular-nums inline-flex w-fit bg-[#082840] px-2.5 py-1 text-xs font-bold text-[#C49A35]">{{ $step['step'] }}</span>
<h3 class="mt-4 text-lg font-bold text-[#082840]">{{ $step['title'][$lang] }}</h3>
<p class="mt-2 text-sm leading-relaxed text-[#485563]">{{ $step['description'][$lang] }}</p>
</article>
@endforeach
</div>
</div>
</section>
<section class="border-b border-[#DCE2E8] bg-white py-16 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">PORTFOLIO</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">Related Verified Projects</h2>
</div>
@if($matches)
@include('projects-grid',['projects'=>$matches])
@else
<div class="mt-8 flex flex-col items-start justify-between gap-5 border border-[#DCE2E8] bg-[#F4F5F6] p-6 sm:flex-row sm:items-center sm:p-8">
<div class="flex items-start gap-4">
<div class="flex h-11 w-11 shrink-0 items-center justify-center border border-[#C49A35]/60 bg-white text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-folder-kanban h-5 w-5 text-[#C49A35]" aria-hidden="true"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2"></path><path d="M8 10v4"></path><path d="M12 10v2"></path><path d="M16 10v6"></path></svg>
</div>
<p class="max-w-2xl text-sm leading-relaxed text-[#485563]">No verified project case studies are published for this service yet. Contact our Doha team to discuss your site requirements.</p>
</div>
<a href="/en/request-quote?service={{ $item['slug'] }}" class="inline-flex shrink-0 items-center gap-2 bg-[#082840] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#061B2C]">
<span>Request a Quote</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
@endif
</div>
</section>
<section class="border-b border-[#DCE2E8] bg-[#F4F5F6] py-16 sm:py-20">
<div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">{{ $item['title'][$lang] }}</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">Frequently Asked Questions</h2>
</div>
<div class="mt-8 space-y-3">
@foreach($extra['faqs'] as $faq)
<div class="border border-[#DCE2E8] bg-white">
<button type="button" aria-expanded="true" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-base font-bold text-[#082840] transition-colors hover:bg-[#F4F5F6]">
<span>{{ $faq['question'][$lang] }}</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-5 w-5 shrink-0 text-[#C49A35] transition-transform rotate-180" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
</button>
<div class="border-t border-[#DCE2E8] px-5 py-4 text-sm leading-relaxed text-[#485563]">{{ $faq['answer'][$lang] }}</div>
</div>
@endforeach
</div>
</div>
</section>
<section class="bg-white py-16 sm:py-20">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="max-w-3xl text-start ">
<div class="mb-3 flex items-center gap-3 justify-start">
<span aria-hidden="true" class="inline-block h-[2px] w-8 shrink-0 bg-[#C49A35]">
</span>
<span class="text-xs font-bold uppercase tracking-[0.16em] text-[#082840]">SERVICES &amp; TECHNICAL CAPABILITIES</span>
</div>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl lg:text-[2.125rem] text-[#082840]">Related Services</h2>
</div>
<div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
@foreach($related as $s)
@include($lang.'.card',['number'=>$s['order']])
@endforeach
</div>
</div>
</section>
<section aria-label="Need This Service for Your Property or Site?" class="relative overflow-hidden bg-[#082840] text-white ">
<div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30">
</div>
<div class="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
<div class="flex flex-col gap-8 border-s-4 border-[#C49A35] ps-6 lg:flex-row lg:items-center lg:justify-between bg-[#061B2C]/60 p-6 sm:p-10">
<div class="max-w-2xl">
<p class="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">{{ $item['title'][$lang] }}</p>
<h2 class="text-2xl font-bold leading-tight sm:text-3xl text-white">Need This Service for Your Property or Site?</h2>
<p class="mt-3 text-base leading-relaxed text-slate-200">Share your drawings, site location, and scope details to receive a tailored quotation.</p>
</div>
<div class="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
<a href="/en/request-quote?service={{ $item['slug'] }}" class="inline-flex items-center justify-center gap-2 bg-[#C49A35] px-6 py-3.5 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47]">
<span>Request a Quotation</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
<a href="/en/contact" class="inline-flex items-center justify-center gap-2 border px-6 py-3.5 text-sm font-semibold transition-colors border-white/30 text-white hover:border-[#C49A35] hover:text-[#C49A35]">Contact Us</a>
</div>
</div>
</div>
</section>