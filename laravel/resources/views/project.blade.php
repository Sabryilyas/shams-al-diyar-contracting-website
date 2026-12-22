<section class="relative overflow-hidden bg-[#061B2C] py-20 text-white">
<img src="{{ $item['image'] }}" alt="" class="absolute inset-0 h-full w-full object-cover opacity-30">
<div class="relative mx-auto max-w-7xl px-4"><a href="/{{ $lang }}/projects">{{ $lang==='ar'?'المشاريع':'Projects' }}</a> / {{ $item['category'][$lang] }}
<h1 class="mt-6 text-3xl font-bold text-white lg:text-5xl">{{ $item['title'][$lang] }}</h1></div></section>
<section class="mx-auto max-w-7xl px-4 py-16">
<h2 class="text-2xl font-bold">{{ $item['location'][$lang] }} · {{ $item['year']??'' }}</h2>
<p>{{ $item['summary'][$lang] }}</p>
<p>{{ $item['clientName']??'' }} {{ $item['clientType'][$lang]??'' }} {{ $item['startDate']??'' }} {{ $item['completionDate']??'' }}</p>
<ul class="my-6">@foreach($item['scope'][$lang]??[] as $scope)<li>✓ {{ $scope }}</li>@endforeach</ul>
@if(!empty($item['beforeImage'])&&!empty($item['afterImage']))
<div class="compare"><img src="{{ $item['afterImage'] }}" alt="After"><img src="{{ $item['beforeImage'] }}" alt="Before"><input type="range" aria-label="Before / After"></div>
@endif
<div class="my-6 grid gap-4 md:grid-cols-3">
@foreach($item['gallery']??[] as $img)<button data-photo><img src="{{ $img }}" alt="{{ $item['title'][$lang] }}"></button>@endforeach
</div><dialog id="gallery"><button data-prev>←</button><img alt=""><button data-next>→</button><button data-close>×</button></dialog>
<a class="bg-[#C49A35] p-3 font-bold" href="/{{ $lang }}/request-quote">{{ $lang==='ar'?'طلب عرض سعر':'Request a Quote' }}</a></section>
