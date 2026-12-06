import {profile} from '@/lib/data'
export default function sitemap(){return [{url:profile.url,lastModified:new Date(),changeFrequency:'monthly',priority:1}]}
