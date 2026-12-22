<div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" data-grid="{{ $page }}">
@foreach(($projects??$data['projects']) as $v)
<article class="border border-[#DCE2E8] bg-white" data-project="{{ $v['status'] }}" data-sector="{{ $v['sector'].' '.$v['category']['en'].' '.$v['category']['ar'] }}">
<a href="/{{ $lang }}/projects/{{ $v['slug'] }}"><img class="aspect-[16/10] w-full object-cover" src="{{ $v['image'] }}" alt="{{ $v['title'][$lang] }}">
<div class="p-6"><span class="text-xs font-bold uppercase text-[#C49A35]">{{ $v['category'][$lang] }} · {{ $v['year']??'' }}</span>
<h3 class="text-lg font-bold">{{ $v['title'][$lang] }}</h3><p>{{ $v['summary'][$lang] }}</p>
<p class="mt-4 text-sm">{{ $v['location'][$lang] }}</p></div></a></article>
@endforeach
</div><p hidden data-empty>{{ $lang==='ar'?'لا توجد مشاريع مطابقة':'No matching projects.' }}</p>
