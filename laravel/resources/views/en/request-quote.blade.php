<div>
<section class="relative overflow-hidden bg-[#061B2C] text-white">
<div class="absolute inset-0">
<img src="/images/about/about-architecture.jpg" alt="TELL US ABOUT YOUR NEXT PROJECT." sizes="100vw" class="object-cover object-center opacity-25" loading="eager" style="position:absolute;inset:0;width:100%;height:100%"/>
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
<span aria-current="page" class="font-semibold text-white">Request a Quote</span>
</li>
</ol>
</nav>
<div class="max-w-3xl">
<div class="mb-3.5 flex flex-wrap items-center gap-3 sm:mb-4">
<span class="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
<span aria-hidden="true" class="h-[2px] w-7 bg-[#C49A35]">
</span>REQUEST A QUOTATION</span>
</div>
<h1 class="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">TELL US ABOUT YOUR NEXT PROJECT.</h1>
<p class="mt-3.5 text-[15px] leading-relaxed text-slate-200 sm:mt-4 sm:text-lg">Share your required services, project location, timeline, and supporting files to help our Doha team prepare a clear and practical quotation.</p>
</div>
</div>
</section>
@include('banner',['placement'=>'quotation_cta'])
<section class="bg-[#F4F5F6] py-12 sm:py-16">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
<div class="lg:col-span-8">
<form data-submit method="post" enctype="multipart/form-data" action="/api/submissions/quotations" class="border border-[#DCE2E8] bg-white p-6 shadow-xs sm:p-8">
@csrf
<input type="hidden" name="locale" value="{{ $lang }}"><input name="website" hidden tabindex="-1" autocomplete="off">
<div class="mb-6 border-b border-[#DCE2E8] pb-5">
<div class="flex items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-check-corner lucide-file-check-2 h-5 w-5 text-[#C49A35]" aria-hidden="true"><path d="M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="m14 20 2 2 4-4"></path></svg>
<h2 class="text-xl font-bold text-[#082840] sm:text-2xl">Project Quotation Form</h2>
</div>
<p class="mt-1.5 text-sm text-[#485563]">Provide as much scope detail as available. Our team reviews every enquiry directly.</p>
</div>
<div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
<div>
<label for="qt-clientName" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Customer / Company Name <span class="text-red-600">*</span>
</label>
<input id="qt-clientName" type="text" placeholder="Individual or organization name" aria-invalid="false" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="clientName"/>
</div>
<div>
<label for="qt-contactPerson" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Contact Person <span class="text-red-600">*</span>
</label>
<input id="qt-contactPerson" type="text" autoComplete="name" placeholder="Full name of primary contact" aria-invalid="false" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="contactPerson"/>
</div>
<div>
<label for="qt-phone" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Mobile Number <span class="text-red-600">*</span>
</label>
<input id="qt-phone" type="tel" dir="ltr" autoComplete="tel" placeholder="+974 XXXX XXXX" aria-invalid="false" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none text-start" name="phone"/>
</div>
<div>
<label for="qt-whatsapp" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">WhatsApp Number <span class="font-normal text-[#485563]">(Optional)</span>
</label>
<input id="qt-whatsapp" type="tel" dir="ltr" placeholder="+974 XXXX XXXX (optional)" aria-invalid="false" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none text-start" name="whatsapp"/>
</div>
<div>
<label for="qt-email" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Email Address <span class="text-red-600">*</span>
</label>
<input id="qt-email" type="email" autoComplete="email" placeholder="name@company.com" aria-invalid="false" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="email"/>
</div>
<div>
<label for="qt-projectLocation" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Project Location <span class="text-red-600">*</span>
</label>
<input id="qt-projectLocation" type="text" placeholder="e.g. Al Sadd, West Bay, Industrial Area, Doha" aria-invalid="false" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="projectLocation"/>
</div>
<div class="sm:col-span-2">
<fieldset>
<legend class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Required Services <span class="text-red-600">*</span>
</legend>
<p class="mt-1 text-xs text-[#485563]">Select one or more services required for your project.</p>
<div class="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
@foreach($published as $s)
<label class="flex cursor-pointer items-center gap-2.5 border px-3.5 py-2.5 text-sm transition-colors border-[#DCE2E8] bg-[#F4F5F6]/50 text-[#485563] hover:border-[#082840]/50">
<input type="checkbox" name="serviceIds[]" value="{{ $s['id'] }}" @checked(in_array(request('service'),[$s['slug'],$s['id']],true)) class="h-4 w-4 shrink-0 accent-[#082840]"/>
<span class="truncate">{{ $s['title'][$lang] }}</span>
</label>
@endforeach
</div>
</fieldset>
</div>
<div>
<label for="qt-industrySector" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Property / Industry Sector</label>
<select id="qt-industrySector" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="industrySector">
<option value="">Select sector (optional)</option>
<option value="residential-villas-compounds">Residential &amp; Villas</option>
<option value="commercial-buildings">Commercial Buildings</option>
<option value="hospitality-hotels">Hospitality &amp; Leisure</option>
<option value="retail-showrooms">Retail &amp; Showrooms</option>
<option value="industrial-facilities">Industrial Facilities</option>
<option value="warehouses-logistics">Warehouses &amp; Logistics</option>
<option value="corporate-offices">Corporate Offices</option>
<option value="education-healthcare">Education &amp; Healthcare</option>
</select>
</div>
<div>
<label for="qt-estimatedAreaSqm" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Approximate Area / Size</label>
<input id="qt-estimatedAreaSqm" type="text" placeholder="e.g. 250 sqm or 2-storey villa (optional)" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="estimatedAreaSqm"/>
</div>
<div>
<label for="qt-expectedStartDate" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Expected Starting Date</label>
<input id="qt-expectedStartDate" type="date" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="expectedStartDate"/>
</div>
<div>
<label for="qt-budgetRange" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Estimated Budget Range</label>
<select id="qt-budgetRange" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="budgetRange">
<option value="">Select approximate range (optional)</option>
<option value="Under QAR 25,000">Under QAR 25,000</option>
<option value="QAR 25,000 – 100,000">QAR 25,000 – 100,000</option>
<option value="QAR 100,000 – 300,000">QAR 100,000 – 300,000</option>
<option value="QAR 300,000+">QAR 300,000+</option>
<option value="To be assessed after site visit">To be assessed after site visit</option>
</select>
</div>
<div class="sm:col-span-2">
<label for="qt-scopeDetails" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Project Description &amp; Scope Details <span class="text-red-600">*</span>
</label>
<textarea id="qt-scopeDetails" rows="5" placeholder="Describe the work required, site condition, and any specific materials or access considerations..." aria-invalid="false" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="scopeDetails">
</textarea>
</div>
<div class="sm:col-span-2">
<p class="mb-2 block text-xs font-bold uppercase tracking-wider text-[#082840]">Supporting Attachments (Drawings, Photos, Documents, Videos)</p>
<div class="space-y-3">
<div role="button" tabindex="0" aria-disabled="false" aria-labelledby="_R_5lm_-title" class="flex cursor-pointer flex-col items-center justify-center border-2 border-dashed px-4 py-7 text-center transition-colors border-[#DCE2E8] bg-[#F4F5F6]/70 hover:border-[#082840] hover:bg-[#F4F5F6]">
<input id="_R_5lm_" type="file" name="files[]" accept=".pdf,.doc,.docx,.xls,.xlsx,.dwg,.dxf,.jpg,.jpeg,.png,.webp,.mp4,.mov,.webm" multiple="" class="sr-only"/>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-upload lucide-upload-cloud mb-2.5 h-8 w-8 text-[#082840]" aria-hidden="true"><path d="M12 13v8"></path><path d="M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742"></path><path d="m9 16 3-3 3 3"></path></svg>
<p id="_R_5lm_-title" class="text-sm font-semibold text-[#082840]">Drag &amp; drop files here, or click to upload</p>
<p class="mt-1 text-xs text-[#485563]">Documents (PDF/DOC/XLS), Drawings (DWG/DXF/PDF), Photos (JPG/PNG/WEBP), or Videos (MP4/MOV/WEBM) — up to 10 MB each (max 10 files).</p>
</div>
</div>
</div>
<div class="sm:col-span-2">
<label class="flex cursor-pointer items-start gap-3 border border-[#DCE2E8] bg-[#F4F5F6]/60 p-3.5 text-sm text-[#082840]">
<input type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-[#082840]" aria-invalid="false" name="consent"/>
<span class="text-xs leading-relaxed text-[#485563]">I agree to {{ $settings['companyName'][$lang] }} using these details to respond to my quotation enquiry.</span>
</label>
</div>
</div>
<div class="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE2E8] pt-6">
<p class="max-w-md text-xs text-[#485563]">Submissions are handled by authorized staff.</p>
<button type="submit" class="inline-flex items-center justify-center gap-2 bg-[#C49A35] px-7 py-3.5 text-sm font-bold text-[#061B2C] transition-colors hover:bg-[#d3aa47] disabled:cursor-not-allowed disabled:opacity-60">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send h-4 w-4" aria-hidden="true"><path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"></path><path d="M20.7 3.3 9.34 14.66"></path></svg>
<span>Submit Quotation Request</span>
</button>
</div>
<div role="alert" tabindex="-1" data-result></div>
</form>
</div>
<aside class="space-y-6 lg:col-span-4">
<div class="border border-[#082840] bg-[#082840] p-6 text-white">
<div class="h-1 w-12 bg-[#C49A35]">
</div>
<h2 class="mt-4 text-xl font-bold text-white">Direct Contact Options</h2>
<p class="mt-2 text-sm leading-relaxed text-slate-200">Prefer to speak directly or share drawings via WhatsApp?</p>
<div class="mt-6 space-y-4">
<a href="tel:{{ preg_replace('/[^0-9+]/','',$settings['phone']) }}" class="flex items-start gap-3 border border-white/15 bg-[#061B2C]/60 p-3.5 transition-colors hover:border-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg>
<div class="min-w-0">
<p class="text-[11px] font-bold uppercase tracking-wider text-[#C49A35]">Direct Phone</p>
<p dir="ltr" class="mt-0.5 text-sm font-bold text-white text-start">{{ $settings['phone'] }}</p>
</div>
</a>
<a href="{{ $settings['whatsappUrl'] }}" target="_blank" rel="noopener noreferrer" class="flex items-start gap-3 border border-white/15 bg-[#061B2C]/60 p-3.5 transition-colors hover:border-[#25D366]">
<img src="/images/brand/whatsapp-logo.png" alt="WhatsApp" class="mt-0.5 h-5 w-5 shrink-0 rounded-full object-cover"/>
<div class="min-w-0">
<p class="text-[11px] font-bold uppercase tracking-wider text-[#C49A35]">WhatsApp Engineering Desk</p>
<p dir="ltr" class="mt-0.5 text-sm font-bold text-white text-start">{{ $settings['phone'] }}</p>
</div>
</a>
<a href="mailto:{{ $settings['email'] }}" class="flex items-start gap-3 border border-white/15 bg-[#061B2C]/60 p-3.5 transition-colors hover:border-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg>
<div class="min-w-0">
<p class="text-[11px] font-bold uppercase tracking-wider text-[#C49A35]">Official Email</p>
<p class="mt-0.5 truncate text-sm font-bold text-white">{{ $settings['email'] }}</p>
</div>
</a>
<div class="flex items-start gap-3 border border-white/15 bg-[#061B2C]/60 p-3.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin mt-0.5 h-5 w-5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
<div class="min-w-0">
<p class="text-[11px] font-bold uppercase tracking-wider text-[#C49A35]">Doha Office</p>
<p class="mt-0.5 text-xs leading-relaxed text-slate-200">{{ $settings['address'][$lang] }}</p>
</div>
</div>
</div>
</div>
<div class="border border-[#DCE2E8] bg-white p-6">
<h2 class="text-base font-bold text-[#082840]">Quotation FAQs</h2>
<div class="mt-4 divide-y divide-[#DCE2E8]">
<div class="py-3 first:pt-0 last:pb-0">
<button type="button" aria-expanded="true" class="flex w-full items-start justify-between gap-2 text-start text-xs font-bold text-[#082840] hover:text-[#C49A35]">
<span>When was {{ $settings['companyName'][$lang] }} established in Qatar?</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-4 w-4 shrink-0 transition-transform rotate-180 text-[#C49A35]" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
</button>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">{{ $settings['companyName'][$lang] }} was established in {{ $settings['cityCountry'][$lang] }} in 2026 under Owner {{ $settings['ownerName'] }}, building on hands-on construction experience that began in Sri Lanka in 2004.</p>
</div>
<div class="py-3 first:pt-0 last:pb-0">
<button type="button" aria-expanded="true" class="flex w-full items-start justify-between gap-2 text-start text-xs font-bold text-[#082840] hover:text-[#C49A35]">
<span>What core services are confirmed in your Company Profile?</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-4 w-4 shrink-0 transition-transform rotate-180 text-[#C49A35]" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
</button>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Our 12 confirmed services cover Building Construction, Masonry &amp; Plastering, Steel &amp; Metal Works, Shuttering Carpentry, Car Parking Works, Waterproofing, Building Maintenance, Electrical Works, Plumbing Works, Gypsum &amp; Partitions, Painting &amp; Tiles, and Furniture Carpentry.</p>
</div>
<div class="py-3 first:pt-0 last:pb-0">
<button type="button" aria-expanded="true" class="flex w-full items-start justify-between gap-2 text-start text-xs font-bold text-[#082840] hover:text-[#C49A35]">
<span>How does the quotation process work?</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-4 w-4 shrink-0 transition-transform rotate-180 text-[#C49A35]" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
</button>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Submit your project details and any drawings or photos via our Request a Quote form (or contact {{ $settings['phone'] }}). Our team reviews the scope, arranges a Doha site assessment if required, and prepares a clear, itemized proposal.</p>
</div>
<div class="py-3 first:pt-0 last:pb-0">
<button type="button" aria-expanded="true" class="flex w-full items-start justify-between gap-2 text-start text-xs font-bold text-[#082840] hover:text-[#C49A35]">
<span>Do you handle both small maintenance repairs and full construction works?</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-4 w-4 shrink-0 transition-transform rotate-180 text-[#C49A35]" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
</button>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Yes. We deliver both full civil/finishing packages and targeted project support works such as paving &amp; interlock repairs, minor concrete patching, sealant replacement, interior refurbishment, and reinstatement after MEP maintenance.</p>
</div>
<div class="py-3 first:pt-0 last:pb-0">
<button type="button" aria-expanded="true" class="flex w-full items-start justify-between gap-2 text-start text-xs font-bold text-[#082840] hover:text-[#C49A35]">
<span>Where is {{ $settings['companyName'][$lang] }} located?</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-4 w-4 shrink-0 transition-transform rotate-180 text-[#C49A35]" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
</button>
<p class="mt-2 text-xs leading-relaxed text-[#485563]">Our Doha office is located at {{ $settings['address'][$lang] }}. You can reach us at {{ $settings['phone'] }} or {{ $settings['email'] }}.</p>
</div>
</div>
</div>
</aside>
</div>
</div>
</section>
</div>