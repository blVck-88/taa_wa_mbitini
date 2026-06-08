<?php

return [
    'theme' => [
        'primary_color' => env('PRIMARY_COLOR', '#0d6efd'),
        'secondary_color' => env('SECONDARY_COLOR', '#198754'),
        'font_family' => env('DEFAULT_FONT', 'Poppins, sans-serif'),
    ],
    'settings' => [
        'allow_page_creation' => env('CMS_ALLOW_PAGE_CREATION', true),
        'allow_layout_creation' => env('CMS_ALLOW_LAYOUT_CREATION', true),
    ]
];
