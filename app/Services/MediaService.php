<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\ImageManager;

class MediaService
{
    protected $imageManager;

    public function __construct()
    {
        // Using GD by default, can be switched to Imagick
        $this->imageManager = ImageManager::gd();
    }

    /**
     * Upload and optionally compress/resize an image.
     */
    public function uploadImage(UploadedFile $file, string $path = 'uploads', int $maxWidth = 1920): string
    {
        $filename = uniqid() . '_' . $file->getClientOriginalName();
        $fullPath = storage_path("app/public/{$path}");

        if (!file_exists($fullPath)) {
            mkdir($fullPath, 0755, true);
        }

        // Process Image
        $image = $this->imageManager->read($file->getRealPath());
        $image->scaleDown(width: $maxWidth);

        $destination = "{$fullPath}/{$filename}";
        $image->save($destination, quality: 80);

        return "{$path}/{$filename}";
    }

    /**
     * Upload a generic document/file.
     */
    public function uploadDocument(UploadedFile $file, string $path = 'documents'): string
    {
        return $file->store($path, 'public');
    }
}
