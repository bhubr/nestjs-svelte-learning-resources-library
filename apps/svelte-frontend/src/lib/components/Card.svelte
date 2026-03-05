<script lang="ts">
  export let media;
</script>

<div class="card bg-base-200 shadow-xl overflow-hidden">
      <figure class="bg-white flex items-center justify-center h-64">
        <img
          src={media.thumbnailUrl}
          alt={media.title}
          class="object-contain w-full h-full {media.type === 'BOOK' ? 'aspect-[3/4]' : 'aspect-video'}"
        />
      </figure>
      <div class="card-body p-4">
        <h2 class="card-title text-sm">{media.title}</h2>
        <div class="card-actions justify-end">
          <div class="badge badge-outline text-xs">{media.type}</div>
        </div>
      </div>
    </div>