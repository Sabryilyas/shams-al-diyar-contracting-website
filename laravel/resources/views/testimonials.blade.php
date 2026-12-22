@if(collect($data['testimonials'])->where('visible',true)->count())
<section class="mx-auto grid max-w-7xl gap-6 px-4 py-16 md:grid-cols-3">
@foreach($data['testimonials'] as $v)
@if($v['visible'])
<blockquote class="border border-[#DCE2E8] p-6"><p class="text-[#C49A35]">{{ str_repeat('★',(int)($v['rating']??0)) }}</p>
{{ $v['quote'][$lang] }}<footer class="mt-4 font-bold">{{ $v['authorName'][$lang] }} · {{ $v['roleOrCompany'][$lang]??'' }}</footer></blockquote>
@endif
@endforeach
</section>
@endif
