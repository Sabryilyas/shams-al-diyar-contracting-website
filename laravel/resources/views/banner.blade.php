@if($notice=$banner($placement))
<div class="p-3 text-center {{ $notice['variant']==='gold'?'bg-[#C49A35]':'bg-[#082840] text-white' }}">
<strong>{{ $notice['title'][$lang] }}</strong> {{ $notice['subtitle'][$lang]??'' }}
@if(!empty($notice['ctaHref']))<a class="underline" href="{{ $notice['ctaHref'] }}">{{ $notice['ctaLabel'][$lang]??'' }}</a>@endif
</div>
@endif
