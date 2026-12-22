<article class="group flex h-full flex-col border border-[#DCE2E8] bg-white transition-all duration-200 hover:border-[#082840] hover:shadow-md">
<div class="relative aspect-[16/10] w-full overflow-hidden bg-[#061B2C]">
<img src="{{ $s['image'] }}" alt="{{ $s['title'][$lang] }}" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" class="object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%"/>
<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-[#061B2C]/75 via-[#061B2C]/15 to-transparent">
</div>
<div class="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
<span class="inline-flex items-center gap-1.5 bg-[#061B2C]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
@include('service-icon')
<span>{{ $s['category'][$lang] }}</span>
</span>
@if(isset($number))<span class="tabular-nums bg-[#C49A35] px-2 py-0.5 text-xs font-bold text-[#061B2C]">{{ sprintf('%02d',$number) }}</span>@endif
</div>
@if($s['status']==='pending_approval')
<div class="absolute start-3 top-3"><span class="border border-[#C49A35] bg-[#061B2C]/90 px-2 py-0.5 text-[11px] font-semibold text-[#F4D98C]">Pending Management Approval</span></div>
@endif
</div>
<div class="flex flex-1 flex-col p-5 sm:p-6">
<h3 class="text-lg font-bold leading-snug text-[#082840] transition-colors group-hover:text-[#061B2C]">
<a href="/en/services/{{ $s['slug'] }}" class="focus-visible:outline-none">{{ $s['title'][$lang] }}</a>
</h3>
<p class="mt-2.5 text-sm leading-relaxed text-[#485563]">{{ $s['shortDescription'][$lang] }}</p>
<ul class="mt-4 space-y-1.5 border-t border-[#F4F5F6] pt-4 text-xs text-[#485563]">
@foreach(array_slice($s['deliverables'][$lang]??[],0,$page==='home'?2:3) as $line)
<li class="flex items-start gap-2">
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C49A35]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
<span>{{ $line }}</span>
</li>
@endforeach
</ul>
<div class="mt-auto pt-5">
<a href="/en/services/{{ $s['slug'] }}" class="inline-flex items-center gap-2 text-sm font-bold text-[#082840] transition-colors hover:text-[#C49A35]">
<span>View Service Scope</span>
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right rtl-flip h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
</a>
</div>
</div>
</article>
