<!doctype html>
<html lang="{{ $lang }}" dir="{{ $lang==='ar'?'rtl':'ltr' }}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
@php
$labels=json_decode(file_get_contents(database_path($lang.'.json')),true)['labels'];
$title=$item['title'][$lang]??$labels[$page]??'';
$title=$page==='home'?$seo['defaultTitle'][$lang]:str_replace('%s',$title,$seo['titleTemplate']??'%s');
@endphp
<title>{{ $title }}</title>
<meta name="description" content="{{ $item['shortDescription'][$lang]??$seo['defaultDescription'][$lang] }}">
<meta name="keywords" content="{{ implode(', ',$seo['keywords'][$lang]??[]) }}">
<meta property="og:title" content="{{ $title }}">
<meta property="og:image" content="{{ rtrim($seo['canonicalBaseUrl'],'/').($item['image']??$seo['ogImage']) }}">
<link rel="canonical" href="{{ $canonical }}">
@foreach(['en','ar'] as $code)
<link rel="alternate" hreflang="{{ $code }}" href="{{ rtrim($seo['canonicalBaseUrl'],'/').'/'.$code.($path==='home'?'':'/'.$path) }}">
@endforeach
<link rel="icon" href="/images/brand/shams-al-diyar-logo.jpeg">
<link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/controls.css">
<script defer src="/site.js"></script>
</head>
<body class="min-h-screen bg-white text-[#485563] antialiased">
@if(!empty($settings['maintenanceNotice'][$lang]))<p class="bg-[#C49A35] p-3 text-center">{{ $settings['maintenanceNotice'][$lang] }}</p>@endif
@include($lang.'.shell')
</body></html>
