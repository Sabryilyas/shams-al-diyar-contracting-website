<div class="mt-8 grid gap-6 md:grid-cols-2">
@foreach($data['vacancies'] as $v)
@if($v['isOpen'])
<article class="border border-[#DCE2E8] bg-white p-6">
<h3 class="text-lg font-bold">{{ $v['title'][$lang] }}</h3>
<p>{{ $v['location'][$lang] }} · {{ $v['department'][$lang] }} · {{ str_replace('_',' ',$v['employmentType']) }}</p>
<p>{{ $v['experienceRequired'][$lang]??'' }}</p><p>{{ $v['summary'][$lang] }}</p>
@foreach(['responsibilities','requirements'] as $field)
<ul class="my-4">@foreach($v[$field][$lang]??[] as $line)<li>• {{ $line }}</li>@endforeach</ul>
@endforeach
<button class="bg-[#082840] px-4 py-3 text-white" data-apply="{{ $v['title'][$lang] }}" data-id="{{ $v['id'] }}" data-dept="{{ $v['department'][$lang] }}">{{ $lang==='ar'?'تقدم الآن':'Apply now' }}</button>
</article>
@endif
@endforeach
</div>
