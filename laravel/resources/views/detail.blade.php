@php
$services=collect($data['services']);
$library=json_decode(file_get_contents(database_path('details.json')),true,512,JSON_THROW_ON_ERROR);
$extra=$library[$item['slug']]??$library['default'];
$related=collect($extra['relatedSlugs'])->map(fn($slug)=>$services->firstWhere('slug',$slug))->filter()->take(3);
if($related->isEmpty()) $related=$published->where('id','!=',$item['id'])->take(3);
$keyword=explode('-',$item['slug'])[0];
$matches=collect($data['projects'])->filter(fn($project)=>str_contains(strtolower(json_encode([$project['category'],$project['summary'],$project['scope']])), $keyword))->take(3)->all();
@endphp
@include($lang.'.detail')
