<div>
<section class="relative overflow-hidden bg-[#061B2C] text-white">
<div class="absolute inset-0">
<img src="/images/hero/hero-doha-skyline.jpg" alt="GET IN TOUCH WITH OUR DOHA OFFICE" sizes="100vw" class="object-cover object-center opacity-25" loading="eager" style="position:absolute;inset:0;width:100%;height:100%"/>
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
<span aria-current="page" class="font-semibold text-white">Contact Us</span>
</li>
</ol>
</nav>
<div class="max-w-3xl">
<div class="mb-3.5 flex flex-wrap items-center gap-3 sm:mb-4">
<span class="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C49A35]">
<span aria-hidden="true" class="h-[2px] w-7 bg-[#C49A35]">
</span>CONTACT SHAMS AL DIYAR</span>
</div>
<h1 class="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">GET IN TOUCH WITH OUR DOHA OFFICE</h1>
<p class="mt-3.5 text-[15px] leading-relaxed text-slate-200 sm:mt-4 sm:text-lg">Reach us directly by phone, WhatsApp, email, or visit our office in {{ $settings['cityCountry'][$lang] }}.</p>
</div>
</div>
</section>
<section class="bg-[#F4F5F6] py-12 sm:py-16">
<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
<div class="grid grid-cols-1 gap-8 lg:grid-cols-12">
<div class="space-y-6 lg:col-span-5">
<div class="border border-[#DCE2E8] bg-white p-6 shadow-xs sm:p-8">
<div class="h-1 w-12 bg-[#C49A35]">
</div>
<h2 class="mt-4 text-xl font-bold text-[#082840] sm:text-2xl">Official Contact Information</h2>
<p class="mt-1.5 text-sm text-[#485563]">Verified company contact details for {{ $settings['companyName'][$lang] }}.</p>
<div class="mt-6 space-y-5">
<div class="flex items-start gap-3.5 border-b border-[#DCE2E8] pb-4">
<div class="flex h-10 w-10 shrink-0 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin h-5 w-5" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
</div>
<div>
<p class="text-xs font-bold uppercase tracking-wider text-[#082840]">Office Address</p>
<p class="mt-1 text-sm leading-relaxed text-[#485563]">{{ $settings['address'][$lang] }}</p>
</div>
</div>
<div class="flex items-start gap-3.5 border-b border-[#DCE2E8] pb-4">
<div class="flex h-10 w-10 shrink-0 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone h-5 w-5" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg>
</div>
<div>
<p class="text-xs font-bold uppercase tracking-wider text-[#082840]">Phone Number</p>
<a href="tel:{{ preg_replace('/[^0-9+]/','',$settings['phone']) }}" dir="ltr" class="mt-1 inline-block text-sm font-bold text-[#082840] hover:text-[#C49A35]">{{ $settings['phone'] }}</a>
</div>
</div>
<div class="flex items-start gap-3.5 border-b border-[#DCE2E8] pb-4">
<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#082840] p-1.5">
<img src="/images/brand/whatsapp-logo.png" alt="WhatsApp" class="h-6 w-6 rounded-full object-cover"/>
</div>
<div>
<p class="text-xs font-bold uppercase tracking-wider text-[#082840]">WhatsApp</p>
<a href="{{ $settings['whatsappUrl'] }}" target="_blank" rel="noopener noreferrer" dir="ltr" class="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#082840] hover:text-[#C49A35]">
<span>{{ $settings['phone'] }}</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link h-3.5 w-3.5" aria-hidden="true"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>
</a>
</div>
</div>
<div class="flex items-start gap-3.5 border-b border-[#DCE2E8] pb-4">
<div class="flex h-10 w-10 shrink-0 items-center justify-center bg-[#082840] text-[#C49A35]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail h-5 w-5" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg>
</div>
<div class="min-w-0">
<p class="text-xs font-bold uppercase tracking-wider text-[#082840]">Email Address</p>
<a href="mailto:{{ $settings['email'] }}" class="mt-1 block truncate text-sm font-bold text-[#082840] hover:text-[#C49A35]">{{ $settings['email'] }}</a>
</div>
</div>
<div class="flex items-start gap-3.5 border-b border-[#DCE2E8] pb-4">
<div class="flex h-10 w-10 shrink-0 items-center justify-center bg-[#F4F5F6] text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock h-5 w-5 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
</div>
<div>
<p class="text-xs font-bold uppercase tracking-wider text-[#082840]">Working Hours</p>
<p class="mt-1 text-sm italic text-[#485563]">{{ $settings['workingHours'][$lang]??'To be confirmed by management' }}</p>
</div>
</div>
<div class="flex items-start gap-3.5">
<div class="flex h-10 w-10 shrink-0 items-center justify-center bg-[#F4F5F6] text-[#082840]">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-globe h-5 w-5 text-[#C49A35]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
</div>
<div>
<p class="text-xs font-bold uppercase tracking-wider text-[#082840]">Social Media Channels</p>
@if(array_filter($settings['socialLinks']??[]))
@foreach($settings['socialLinks'] as $label=>$url)
@if($url)<a class="px-3 underline" href="{{ $url }}">{{ ucfirst($label) }}</a>@endif
@endforeach
@else
<p class="mt-1 text-sm italic text-[#485563]">Official social media links to be confirmed by management</p>
@endif
</div>
</div>
</div>
</div>
<div class="border border-[#DCE2E8] bg-white p-4 shadow-xs sm:p-5">
<div class="mb-3 flex flex-wrap items-center justify-between gap-2">
<h3 class="text-sm font-bold text-[#082840]">Doha Office Location Map</h3>
<a href="https://www.google.com/maps/search/?api=1&amp;query={{ rawurlencode($settings['address']['en']) }}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-bold text-[#082840] underline decoration-[#C49A35] underline-offset-4 hover:text-[#C49A35]">
<span>Open Address in Google Maps</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link h-3.5 w-3.5" aria-hidden="true"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>
</a>
</div>
<div class="overflow-hidden border border-[#DCE2E8] bg-[#F4F5F6]">
<iframe title="Doha Office Location Map" src="https://maps.google.com/maps?q={{ rawurlencode($settings['address']['en']) }}&amp;output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" class="h-64 w-full border-0">
</iframe>
</div>
</div>
</div>
<div class="lg:col-span-7">
<form data-submit method="post" enctype="multipart/form-data" action="/api/submissions/contact" class="border border-[#DCE2E8] bg-white p-6 shadow-xs sm:p-8">
@csrf
<input type="hidden" name="locale" value="{{ $lang }}"><input name="website" hidden tabindex="-1" autocomplete="off">
<div class="mb-6 border-b border-[#DCE2E8] pb-5">
<div class="flex items-center gap-2.5">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square h-5 w-5 text-[#C49A35]" aria-hidden="true"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path></svg>
<h2 class="text-xl font-bold text-[#082840] sm:text-2xl">Send an Enquiry</h2>
</div>
<p class="mt-1.5 text-sm text-[#485563]">Have a question or need to arrange a site visit? Send us a message.</p>
</div>
<div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
<div>
<label for="contact-name" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Your Name <span class="text-red-600">*</span>
</label>
<input id="contact-name" type="text" autoComplete="name" placeholder="Enter your full name" aria-invalid="false" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="name"/>
</div>
<div>
<label for="contact-email" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Email Address <span class="text-red-600">*</span>
</label>
<input id="contact-email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid="false" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="email"/>
</div>
<div>
<label for="contact-phone" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Phone / WhatsApp Number <span class="font-normal text-[#485563]">(Optional)</span>
</label>
<input id="contact-phone" type="tel" dir="ltr" autoComplete="tel" placeholder="+974 XXXX XXXX (optional)" aria-invalid="false" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none text-start" name="phone"/>
</div>
<div>
<label for="contact-preferredChannel" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Preferred Reply Channel</label>
<select id="contact-preferredChannel" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="preferredChannel">
<option value="phone">Phone Call</option>
<option value="whatsapp">WhatsApp</option>
<option value="email">Email</option>
</select>
</div>
<div class="sm:col-span-2">
<label for="contact-subject" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Subject <span class="text-red-600">*</span>
</label>
<input id="contact-subject" type="text" placeholder="How can we help you?" aria-invalid="false" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="subject"/>
</div>
<div class="sm:col-span-2">
<label for="contact-message" class="block text-xs font-bold uppercase tracking-wider text-[#082840]">Message <span class="text-red-600">*</span>
</label>
<textarea id="contact-message" rows="5" placeholder="Write your message or site enquiry details..." aria-invalid="false" class="mt-1.5 w-full border border-[#DCE2E8] bg-white px-3.5 py-2.5 text-sm text-[#082840] placeholder:text-slate-400 focus:border-[#082840] focus:outline-none" name="message">
</textarea>
</div>
<div class="sm:col-span-2">
<label class="flex cursor-pointer items-start gap-3 border border-[#DCE2E8] bg-[#F4F5F6]/60 p-3.5 text-sm text-[#082840]">
<input type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-[#082840]" aria-invalid="false" name="consent"/>
<span class="text-xs leading-relaxed text-[#485563]">I consent to {{ $settings['companyName'][$lang] }} using this information to respond to my enquiry.</span>
</label>
</div>
</div>
<div class="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE2E8] pt-6">
<p class="max-w-md text-xs text-[#485563]">Submissions are handled by authorized staff.</p>
<button type="submit" class="inline-flex items-center justify-center gap-2 bg-[#082840] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#061B2C] disabled:cursor-not-allowed disabled:opacity-60">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send h-4 w-4 text-[#C49A35]" aria-hidden="true"><path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"></path><path d="M20.7 3.3 9.34 14.66"></path></svg>
<span>Send Message</span>
</button>
</div>
<div role="alert" tabindex="-1" data-result></div>
</form>
</div>
</div>
</div>
</section>
</div>