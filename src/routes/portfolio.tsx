import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { pageHead, categories } from '@/lib/studio';
import { ConsultationCTA, ProjectGallery } from '@/components/studio';
export const Route=createFileRoute('/portfolio')({validateSearch:z.object({category:z.string().optional()}),head:()=>pageHead('Our Portfolio','Explore a curated collection of modern homes, apartments, bedrooms, kitchens, and commercial interior concepts.'),component:Portfolio});
function Portfolio(){const {category}=Route.useSearch();const navigate=Route.useNavigate();const active=category&&categories.includes(category)?category:'All Projects';return <main><section className="page-intro"><span className="eyebrow">THE PORTFOLIO</span><h1>Thoughtful spaces.<br/><em>Timeless stories.</em></h1><p>A curated collection of possibilities.<br/>Explore the textures, materials, and moments that inspire our work.</p></section><section className="section portfolio-section"><ProjectGallery category={active} onFilter={c=>navigate({search:c==='All Projects'?{}:{category:c},resetScroll:false})}/></section><ConsultationCTA/></main>}
