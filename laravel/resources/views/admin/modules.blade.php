@if($errors->any())<div role="alert" class="panel">@foreach($errors->all() as $error)<p>{{ $error }}</p>@endforeach</div>@endif
@if(session('saved'))<p role="status" class="panel">Saved</p>@endif
@foreach($modules as $module)
<section id="{{ $module }}" data-panel @if($module!=='overview') hidden @endif>
<h1 class="mb-6 text-2xl font-bold">{{ $module==='overview'?'Executive Overview':ucwords(str_replace('-',' ',$module)) }}</h1>
@if($module==='overview')
<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
@foreach(array_slice($modules,1) as $name)
<a href="#{{ $name }}" class="panel text-sm font-semibold">{{ ucwords(str_replace('-',' ',$name)) }}
<strong class="mt-3 block text-3xl text-[#082840]">{{ isset($inbox[$name])?$inbox[$name]->total():(isset($data[$name])&&array_is_list($data[$name])?count($data[$name]):'→') }}</strong></a>
@endforeach
</div>
@elseif(isset($inbox[$module]))
@php
$kind=$module==='enquiries'?'contact':$module;
@endphp
<div class="panel"><label>Filter this page <select data-status><option value="">All</option>@foreach(App\Site::STATUS[$kind] as $state)<option>{{ $state }}</option>@endforeach</select></label></div>
@forelse($inbox[$module] as $row)
<article class="panel" data-state="{{ $row->status }}">
<h2 class="text-lg font-bold">{{ $row->reference }}</h2><time>{{ $row->created_at }}</time>
<dl class="mt-4 grid gap-3 sm:grid-cols-2">
@foreach($row->payload as $key=>$value)
@if($value!==null)<div><dt class="text-xs font-bold uppercase">{{ Str::headline($key) }}</dt>
<dd>{{ is_array($value)?implode(', ',$value):$value }}</dd></div>@endif
@endforeach
</dl>
@foreach($row->files as $file)
<a class="my-4 block underline" data-bytes="{{ $file['bytes'] }}" download="{{ $file['name'] }}" href="{{ $file['url'] }}">Download {{ $file['name'] }} ({{ $file['bytes'] }} bytes)</a>
@endforeach
<form method="post" action="/api/submissions/{{ $kind }}/{{ $row->id }}#{{ $module }}">@csrf @method('PATCH')
<label>Status<select name="status">@foreach(App\Site::STATUS[$kind] as $state)<option @selected($state===$row->status)>{{ $state }}</option>@endforeach</select></label>
<button>Update status</button></form></article>
@empty<p class="panel">No submissions yet.</p>@endforelse
{{ $inbox[$module]->fragment($module)->links() }}
@else
@php
$singleton=in_array($module,App\Site::SETTINGS)||$module==='seo';
$entries=$singleton?[$data[$module==='seo'?'seo':'settings']]:[[],...$data[$module]];
@endphp
@foreach($entries as $entry)
<details class="panel" @if($singleton) open @endif>
<summary class="cursor-pointer font-bold">{{ $entry['title']['en']??$entry['authorName']['en']??($singleton?'Edit settings':'+ Add new') }}
@if(isset($entry['status'])) · {{ $entry['status'] }} @endif</summary>
<form method="post" action="/api/cms/{{ $module }}{{ !$singleton && $entry?'/'.$entry['id']:'' }}#{{ $module }}">
@csrf
<input type="hidden" name="revision" value="{{ $entry['revision']??0 }}">
<div class="grid gap-x-4 sm:grid-cols-2">
@foreach(App\Http\Controllers\ContentController::fields($module) as $key=>$type)
@foreach(in_array($type,['list','text'])?['en','ar']:[''] as $locale)
@php
$path=$key.($locale?'.'.$locale:'');
$name=preg_replace('/\.([^.]+)/','[$1]',$path);
$value=data_get($entry,$path);
@endphp
<label>{{ Str::headline(str_replace('.',' ',$key)) }} {{ strtoupper($locale) }}
@if($type==='bool')
<input type="hidden" name="{{ $name }}" value="0"><input type="checkbox" name="{{ $name }}" value="1" @checked($value)>
@elseif(str_contains($type,','))
<select name="{{ $name }}">@foreach(explode(',',$type) as $opt)<option @selected($value===$opt)>{{ $opt }}</option>@endforeach</select>
@elseif(in_array($type,['list','images','text']))
@if($type!=='text') (one per line) @endif
<textarea dir="{{ $locale==='ar'?'rtl':'ltr' }}" name="{{ $name }}" rows="3">{{ is_array($value)?implode("\n",$value):$value }}</textarea>
@else
<input type="{{ in_array($type,['date','number','email','url'])?$type:'text' }}" name="{{ $name }}" value="{{ $value }}" placeholder="{{ $type==='image'?'/images/…':'' }}">
@endif
</label>
@endforeach
@endforeach
</div>
<button>Save changes</button>
@if(!$singleton && $entry && auth()->user()->role==='admin')<button name="_method" value="DELETE" data-delete formnovalidate>Delete</button>@endif
</form>
</details>
@endforeach
@endif
</section>
@endforeach
