<div class="flex min-h-screen flex-col overflow-x-hidden bg-white text-[#485563]">
@include('banner',['placement'=>'top_announcement'])
<a href="#main-content" class="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-[#082840] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white">Skip to main content</a>
<header class="sticky top-0 z-40 w-full bg-white shadow-xs">
<div class="border-b border-white/10 bg-[#061B2C] text-[11px] text-slate-200 sm:text-xs">
<div class="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-1.5 sm:px-6 lg:px-8">
<div class="flex min-w-0 items-center gap-x-4">
<a href="tel:{{ preg_replace('/[^0-9+]/','',$settings['phone']) }}" class="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg>
<span class="ltr-only-num tabular-nums whitespace-nowrap">{{ $settings['phone'] }}</span>
</a>
<a href="mailto:{{ $settings['email'] }}" class="hidden items-center gap-1.5 text-slate-300 transition-colors hover:text-[#C49A35] md:inline-flex">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg>
<span class="truncate">{{ $settings['email'] }}</span>
</a>
</div>
<div class="flex shrink-0 items-center gap-3">
<a href="{{ $settings['whatsappUrl'] }}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-semibold text-white transition-colors hover:border-[#25D366] hover:bg-white/10">
<img src="/images/brand/whatsapp-logo.png" alt="WhatsApp" class="h-3.5 w-3.5 shrink-0 rounded-full object-cover"/>
<span class="whitespace-nowrap">WhatsApp</span>
</a>
<span class="hidden items-center gap-1.5 border-s border-white/15 ps-3 text-slate-300 sm:inline-flex">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
<span class="whitespace-nowrap">{{ $settings['cityCountry'][$lang] }}</span>
</span>
</div>
</div>
</div>
<div class="border-b border-[#DCE2E8] bg-white/95 backdrop-blur-md">
<div class="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6 sm:py-2.5 lg:px-8">
<a href="/en" class="flex min-w-0 flex-1 items-center gap-2 sm:gap-3 lg:flex-initial focus-visible:outline-none">
<div class="relative h-10 w-12 shrink-0 overflow-hidden rounded-md border border-[#DCE2E8] bg-white p-0.5 shadow-2xs sm:h-11 sm:w-14">
<img src="/images/brand/shams-al-diyar-logo.jpeg" alt="{{ $settings['companyName'][$lang] }}" sizes="56px" class="object-contain" loading="eager" style="position:absolute;inset:0;width:100%;height:100%"/>
</div>
<div class="min-w-0">
<span class="block truncate text-[13px] font-bold leading-tight text-[#082840] sm:text-[15px]">{{ $settings['companyName'][$lang] }}</span>
<span class="block truncate text-[9px] font-bold uppercase tracking-[0.14em] text-[#C49A35] sm:text-[10px]">{{ $settings['slogan'][$lang] }}</span>
</div>
</a>
<nav aria-label="Primary Navigation" class="hidden items-center gap-1 lg:flex xl:gap-1.5">
<a href="/en"  class="relative whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-semibold transition-all xl:px-3 xl:text-sm text-[#485563]">Home</a>
<a href="/en/about" class="relative whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-semibold transition-all xl:px-3 xl:text-sm text-[#485563] hover:bg-[#F4F5F6]/60 hover:text-[#082840]">About Us</a>
<a href="/en/services" class="relative whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-semibold transition-all xl:px-3 xl:text-sm text-[#485563] hover:bg-[#F4F5F6]/60 hover:text-[#082840]">Services</a>
<a href="/en/projects" class="relative whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-semibold transition-all xl:px-3 xl:text-sm text-[#485563] hover:bg-[#F4F5F6]/60 hover:text-[#082840]">Projects</a>
<a href="/en/quality-safety" class="relative whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-semibold transition-all xl:px-3 xl:text-sm text-[#485563] hover:bg-[#F4F5F6]/60 hover:text-[#082840]">Quality &amp; Safety</a>
<a href="/en/careers" class="relative whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-semibold transition-all xl:px-3 xl:text-sm text-[#485563] hover:bg-[#F4F5F6]/60 hover:text-[#082840]">Careers</a>
<a href="/en/contact" class="relative whitespace-nowrap rounded-md px-2.5 py-2 text-[13px] font-semibold transition-all xl:px-3 xl:text-sm text-[#485563] hover:bg-[#F4F5F6]/60 hover:text-[#082840]">Contact Us</a>
</nav>
<div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
<button type="button" data-switch="1" aria-label="Language: العربية" class="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border border-[#DCE2E8] bg-[#F4F5F6]/80 px-3 text-xs font-bold text-[#082840] shadow-2xs transition-all hover:border-[#C49A35] hover:bg-white lg:h-9">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-globe h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
<span class="whitespace-nowrap">العربية</span>
</button>
<a href="{{ $settings['whatsappUrl'] }}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ({{ $settings['phone'] }})" class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#DCE2E8] bg-white shadow-2xs transition-all hover:border-[#25D366] hover:bg-[#F4F5F6] active:scale-95 lg:hidden">
<img src="/images/brand/whatsapp-logo.png" alt="WhatsApp" class="h-7 w-7 rounded-full object-cover"/>
</a>
<a href="/en/request-quote" class="hidden items-center gap-1.5 rounded-md border-b-2 border-[#C49A35] bg-[#082840] px-3.5 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#061B2C] md:inline-flex xl:px-4 xl:text-sm">
<span class="whitespace-nowrap">Request a Quote</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
<button type="button" data-menu="open" aria-label="Open navigation menu" aria-expanded="false" class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#DCE2E8] bg-white text-[#082840] shadow-2xs transition-colors hover:bg-[#F4F5F6] lg:hidden">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu h-5 w-5" aria-hidden="true"><path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path></svg>
</button>
</div>
</div>
</div>
<div role="dialog" hidden aria-modal="true" aria-label="Open navigation menu" class="fixed inset-0 z-50 flex justify-end lg:hidden">
<div aria-hidden="true" data-menu="close" class="fixed inset-0 bg-[#061B2C]/75 backdrop-blur-xs transition-opacity">
</div>
<div class="relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto border-s-2 border-[#C49A35] bg-white shadow-2xl">
<div class="flex items-center justify-between border-b border-[#DCE2E8] bg-white px-5 py-4">
<div class="flex min-w-0 items-center gap-3">
<div class="relative h-10 w-13 shrink-0 overflow-hidden rounded-md border border-[#DCE2E8] bg-white p-0.5">
<img src="/images/brand/shams-al-diyar-logo.jpeg" alt="{{ $settings['companyName'][$lang] }}" sizes="52px" class="object-contain" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
</div>
<div class="min-w-0">
<p class="truncate text-sm font-bold text-[#082840]">{{ $settings['companyName'][$lang] }}</p>
<p class="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-[#C49A35]">{{ $settings['slogan'][$lang] }}</p>
</div>
</div>
<button type="button" data-menu="close" aria-label="Close navigation menu" class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#DCE2E8] text-[#082840] transition-colors hover:bg-[#F4F5F6]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x h-5 w-5" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
</button>
</div>
<nav aria-label="Mobile Navigation" class="flex-1 px-4 py-4">
<ul class="space-y-1">
<li>
<a href="/en" data-menu="close"  class="flex min-h-[44px] items-center justify-between rounded-md px-3.5 py-2.5 text-[15px] font-semibold transition-colors text-[#082840]">
<span>Home</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</li>
<li>
<a href="/en/about" data-menu="close" class="flex min-h-[44px] items-center justify-between rounded-md px-3.5 py-2.5 text-[15px] font-semibold transition-colors text-[#082840] hover:bg-[#F4F5F6]">
<span>About Us</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0 text-[#485563]" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</li>
<li>
<a href="/en/services" data-menu="close" class="flex min-h-[44px] items-center justify-between rounded-md px-3.5 py-2.5 text-[15px] font-semibold transition-colors text-[#082840] hover:bg-[#F4F5F6]">
<span>Services</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0 text-[#485563]" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</li>
<li>
<a href="/en/projects" data-menu="close" class="flex min-h-[44px] items-center justify-between rounded-md px-3.5 py-2.5 text-[15px] font-semibold transition-colors text-[#082840] hover:bg-[#F4F5F6]">
<span>Projects</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0 text-[#485563]" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</li>
<li>
<a href="/en/quality-safety" data-menu="close" class="flex min-h-[44px] items-center justify-between rounded-md px-3.5 py-2.5 text-[15px] font-semibold transition-colors text-[#082840] hover:bg-[#F4F5F6]">
<span>Quality &amp; Safety</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0 text-[#485563]" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</li>
<li>
<a href="/en/careers" data-menu="close" class="flex min-h-[44px] items-center justify-between rounded-md px-3.5 py-2.5 text-[15px] font-semibold transition-colors text-[#082840] hover:bg-[#F4F5F6]">
<span>Careers</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0 text-[#485563]" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</li>
<li>
<a href="/en/contact" data-menu="close" class="flex min-h-[44px] items-center justify-between rounded-md px-3.5 py-2.5 text-[15px] font-semibold transition-colors text-[#082840] hover:bg-[#F4F5F6]">
<span>Contact Us</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0 text-[#485563]" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</li>
<li>
<a href="/en/industries" data-menu="close" class="flex min-h-[44px] items-center justify-between rounded-md px-3.5 py-2.5 text-[15px] font-semibold transition-colors text-[#082840] hover:bg-[#F4F5F6]">
<span>Industries</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0 text-[#485563]" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</li>
</ul>
<div class="mt-5 space-y-2.5 border-t border-[#DCE2E8] pt-5">
<a href="/en/request-quote" data-menu="close" class="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#C49A35] px-5 py-3 text-sm font-bold text-[#061B2C] shadow-xs transition-colors hover:bg-[#d3aa47]">
<span>Request a Quote</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
<button type="button" data-switch="1" class="flex min-h-[44px] w-full items-center justify-between rounded-md border border-[#DCE2E8] bg-[#F4F5F6] px-4 py-3 text-sm font-semibold text-[#082840] transition-colors hover:border-[#082840]">
<span class="flex items-center gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-globe h-4 w-4 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
<span>Language</span>
</span>
<span class="font-bold text-[#082840]">العربية</span>
</button>
</div>
</nav>
<div class="border-t border-[#DCE2E8] bg-[#F4F5F6] px-4 py-4">
<div class="grid grid-cols-2 gap-2.5">
<a href="tel:{{ preg_replace('/[^0-9+]/','',$settings['phone']) }}" class="flex min-h-[56px] items-center gap-2.5 rounded-md border border-[#DCE2E8] bg-white p-3 shadow-2xs transition-colors hover:border-[#082840]">
<span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone h-4 w-4" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg>
</span>
<div class="min-w-0">
<span class="block text-[10px] font-bold uppercase tracking-wider text-[#485563]">Call Now</span>
<span class="ltr-only-num block truncate text-xs font-bold text-[#082840]">{{ $settings['phone'] }}</span>
</div>
</a>
<a href="{{ $settings['whatsappUrl'] }}" target="_blank" rel="noopener noreferrer" class="flex min-h-[56px] items-center gap-2.5 rounded-md border border-[#DCE2E8] bg-white p-3 shadow-2xs transition-colors hover:border-[#25D366]">
<img src="/images/brand/whatsapp-logo.png" alt="WhatsApp" class="h-8 w-8 shrink-0 rounded-full object-cover"/>
<div class="min-w-0">
<span class="block text-[10px] font-bold uppercase tracking-wider text-[#485563]">WhatsApp</span>
<span class="block truncate text-xs font-bold text-[#082840]">Quick Chat</span>
</div>
</a>
</div>
<a href="mailto:{{ $settings['email'] }}" class="mt-2.5 flex min-h-[44px] items-center gap-2.5 rounded-md border border-[#DCE2E8] bg-white px-3 py-2.5 text-xs font-medium text-[#082840] shadow-2xs transition-colors hover:border-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg>
<span class="truncate">{{ $settings['email'] }}</span>
</a>
</div>
</div>
</div>
</header>
<main id="main-content" class="min-w-0 flex-1">@include(in_array($page,['detail','project'])?$page:$lang.'.'.$page)</main>
<footer class="relative border-t-4 border-[#C49A35] bg-[#061B2C] text-slate-200">
<div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
<div class="lg:col-span-4">
<div class="flex items-center gap-3.5">
<div class="relative h-14 w-20 shrink-0 border border-white/20 bg-white p-1">
<img src="/images/brand/shams-al-diyar-logo.jpeg" alt="{{ $settings['companyName'][$lang] }}" sizes="80px" class="object-contain" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
</div>
<div class="min-w-0">
<p class="text-base font-bold text-white">{{ $settings['companyName'][$lang] }}</p>
<p class="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C49A35]">{{ $settings['slogan'][$lang] }}</p>
</div>
</div>
<p class="mt-5 text-sm leading-relaxed text-slate-300">Practical civil construction, MEP services, waterproofing, interior finishing, and building maintenance in {{ $settings['cityCountry'][$lang] }}.</p>
<p class="mt-3 border-s-2 border-[#C49A35] ps-3 text-xs leading-relaxed text-slate-300">Building on construction roots since 2004 in Sri Lanka — Established in {{ $settings['cityCountry'][$lang] }} in 2026.</p>
</div>
<div class="lg:col-span-2">
<h3 class="text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">Quick Links</h3>
<ul class="mt-4 space-y-2.5 text-sm">
<li>
<a href="/en" class="transition-colors hover:text-[#C49A35]">Home</a>
</li>
<li>
<a href="/en/about" class="transition-colors hover:text-[#C49A35]">About Us</a>
</li>
<li>
<a href="/en/projects" class="transition-colors hover:text-[#C49A35]">Projects</a>
</li>
<li>
<a href="/en/industries" class="transition-colors hover:text-[#C49A35]">Industries</a>
</li>
<li>
<a href="/en/quality-safety" class="transition-colors hover:text-[#C49A35]">Quality &amp; Safety</a>
</li>
<li>
<a href="/en/careers" class="transition-colors hover:text-[#C49A35]">Careers</a>
</li>
<li>
<a href="/en/contact" class="transition-colors hover:text-[#C49A35]">Contact Us</a>
</li>
</ul>
</div>
<div class="lg:col-span-3">
<h3 class="text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">Core Services</h3>
<ul class="mt-4 space-y-2.5 text-sm">
@foreach($published->take(6) as $s)
<li><a href="/{{ $lang }}/services/{{ $s['slug'] }}">{{ $s['title'][$lang] }}</a></li>
@endforeach
<li class="pt-1">
<a href="/en/services" class="font-semibold text-[#C49A35] hover:underline">View All</a>
</li>
</ul>
</div>
<div class="lg:col-span-3">
<h3 class="text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">Doha Office</h3>
<ul class="mt-4 space-y-3 text-sm text-slate-300">
<li class="flex items-start gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
<span>{{ $settings['address'][$lang] }}</span>
</li>
<li>
<a href="tel:{{ preg_replace('/[^0-9+]/','',$settings['phone']) }}" class="flex items-center gap-2.5 text-white transition-colors hover:text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg>
<span class="ltr-only-num tabular-nums">{{ $settings['phone'] }}</span>
</a>
</li>
<li>
<a href="{{ $settings['whatsappUrl'] }}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2.5 text-white transition-colors hover:text-[#C49A35]">
<img src="/images/brand/whatsapp-logo.png" alt="WhatsApp" class="h-4 w-4 shrink-0 rounded-full object-cover"/>
<span>WhatsApp</span>
</a>
</li>
<li>
<a href="mailto:{{ $settings['email'] }}" class="flex items-center gap-2.5 break-all transition-colors hover:text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg>
<span>{{ $settings['email'] }}</span>
</a>
</li>
<li class="flex items-start gap-2.5 text-xs text-slate-300">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock mt-0.5 h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
<span>{{ $settings['workingHours'][$lang]??'To be confirmed by management' }}</span>
</li>
</ul>
</div>
</div>
<div class="mt-12 border-t border-white/10 pt-6">
<div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
<p class="text-xs text-slate-300">© 2026 {{ $settings['companyName'][$lang] }}. All rights reserved.</p>
<div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
<a href="/en/legal/privacy" class="transition-colors hover:text-[#C49A35]">Privacy Policy</a>
<a href="/en/legal/terms" class="transition-colors hover:text-[#C49A35]">Terms of Use</a>
<a href="/admin-preview" class="font-semibold text-[#C49A35] transition-colors hover:underline">Admin Dashboard Preview</a>
</div>
</div>
@foreach($settings['socialLinks']??[] as $label=>$href)
@if($href)<a class="px-3" href="{{ $href }}">{{ ucfirst($label) }}</a>@endif
@endforeach
<div class="mt-4 flex items-start gap-2 border border-white/10 bg-[#082840]/60 px-3.5 py-2.5 text-[11px] text-slate-300">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-exclamation-point lucide-shield-alert mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>
<span>Submissions are handled by authorized staff.</span>
</div>
</div>
</div>
</footer>
<div aria-label="Quick Contact Actions" class="fixed bottom-4 end-4 z-30 flex flex-col items-end gap-2.5 sm:bottom-6 sm:end-6">
<a href="{{ $settings['whatsappUrl'] }}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ({{ $settings['phone'] }})" class="group relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#25D366]/70 bg-[#082840] text-white shadow-xl transition-all hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#061B2C] sm:h-auto sm:w-auto sm:gap-2.5 sm:py-2 sm:ps-2 sm:pe-4">
<span aria-hidden="true" class="pointer-events-none absolute -inset-0.5 rounded-full bg-[#25D366]/25 opacity-75 animate-pulse sm:hidden">
</span>
<img src="/images/brand/whatsapp-logo.png" alt="WhatsApp" class="relative h-8 w-8 shrink-0 rounded-full object-cover sm:h-7 sm:w-7"/>
<span class="hidden whitespace-nowrap text-xs font-bold tracking-wide sm:inline">WhatsApp</span>
</a>
<a href="tel:{{ preg_replace('/[^0-9+]/','',$settings['phone']) }}" aria-label="Call Now {{ $settings['phone'] }}" class="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C49A35] bg-[#061B2C]/95 text-white shadow-lg backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:bg-[#082840] sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone h-4 w-4 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg>
<span class="hidden whitespace-nowrap text-xs font-bold sm:inline">Call Now</span>
</a>
</div>
</div>
