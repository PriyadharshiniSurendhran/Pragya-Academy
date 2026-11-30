// Publish only photographs you have permission to share. Use compressed WebP or JPEG.
export type GalleryItem = {id:string;title:string;category:'Academy'|'School workshops'|'College workshops'|'Events';image:string;alt?:string;caption?:string};
export const gallery: GalleryItem[] = [];
