import living from '@/assets/living.asset.json';
import bedroom from '@/assets/bedroom.asset.json';
import kitchen from '@/assets/kitchen.asset.json';
import logo from '@/assets/barbara-logo.asset.json';
import ceoPortrait from '@/assets/barbara-ceo-portrait.asset.json';
import ceoFull from '@/assets/barbara-ceo-full.asset.json';
export const studioContact = {
  phone: '+1 513 999 2311',
  email: 'Barbaragruber07@gmail.com',
  phoneHref: 'tel:+15139992311',
  emailHref: 'mailto:Barbaragruber07@gmail.com',
};
export const brandImages = { logo: logo.url, ceoPortrait: ceoPortrait.url, ceoFull: ceoFull.url };
export const images = { living: living.url, bedroom: bedroom.url, kitchen: kitchen.url };
export const services = [
  { title: 'Residential Interior Design', description: 'Thoughtfully composed homes, designed around the way you live.', image: images.living, benefits: 'A cohesive home · Personal material palettes · Comfort-led layouts' },
  { title: 'Commercial Interior Design', description: 'Distinctive environments that express your brand and welcome your customers.', image: images.kitchen, benefits: 'Brand-led concepts · Customer-focused flow · Durable finishes' },
  { title: 'Living Room Design', description: 'Inviting spaces where everyday moments become something special.', image: images.living, benefits: 'Balanced furniture plans · Layered lighting · Beautiful gathering spaces' },
  { title: 'Bedroom Design', description: 'Restful retreats with a considered balance of softness, texture, and light.', image: images.bedroom, benefits: 'Restful color palettes · Thoughtful storage · Soft tactile finishes' },
  { title: 'Kitchen and Dining Design', description: 'Beautifully functional spaces for cooking, sharing, and connecting.', image: images.kitchen, benefits: 'Practical workflows · Material selection · Dining room styling' },
  { title: 'Office Interior Design', description: 'Inspiring workplaces that bring focus, wellbeing, and purpose together.', image: images.living, benefits: 'Workplace zoning · Ergonomic furniture · Lighting plans' },
  { title: 'Space Planning and Layout', description: 'Unlock the potential of every square foot with an intuitive, purposeful plan.', image: images.kitchen, benefits: 'Clear circulation · Optimized layouts · Better use of space' },
  { title: 'Furniture Selection and Styling', description: 'A curated mix of distinctive furniture and the details that make it yours.', image: images.bedroom, benefits: 'Considered sourcing · Scale and proportion · Finishing touches' },
  { title: 'Interior Decoration and Finishing', description: 'Layered textures, refined finishes, and a beautifully resolved final detail.', image: images.living, benefits: 'Color consultations · Textiles and art · Material coordination' },
  { title: 'Renovation and Remodeling', description: 'A fresh perspective on your existing space, from first concept to final finish.', image: images.kitchen, benefits: 'Design direction · Finish specifications · A cohesive transformation' },
];
export const categories = ['All Projects', 'Modern Homes', 'Luxury Apartments', 'Living Rooms', 'Bedrooms', 'Kitchens', 'Offices', 'Commercial Spaces'];
export const projects = [
  { name: 'The Oak Residence', category: 'Modern Homes', image: images.living, description: 'A warm modern sanctuary where natural materials and sculptural forms find their balance.' },
  { name: 'A Quiet Retreat', category: 'Bedrooms', image: images.bedroom, description: 'Soft linen, warm oak, and gentle light create an intimate space to slow down.' },
  { name: 'The Travertine Kitchen', category: 'Kitchens', image: images.kitchen, description: 'A considered kitchen and dining concept with tactile stone and timeless craftsmanship.' },
  { name: 'The Ivory Apartment', category: 'Luxury Apartments', image: images.bedroom, description: 'Understated elegance imagined for a light-filled urban home.' },
  { name: 'Gathering in Light', category: 'Living Rooms', image: images.living, description: 'An open, welcoming living space built around connection and natural light.' },
  { name: 'The Creative Studio', category: 'Offices', image: images.kitchen, description: 'An illustrative workplace concept with a warm, residential sensibility.' },
  { name: 'The Welcome Lounge', category: 'Commercial Spaces', image: images.living, description: 'A hospitality-inspired concept designed to make every arrival feel special.' },
];
export type Project = (typeof projects)[number];
export function filterProjects(category: string) {
  return category === 'All Projects' || !categories.includes(category) ? projects : projects.filter(p => p.category === category);
}
export function pageHead(title: string, description: string, image = images.living) {
  return { meta: [{ title: `${title} | Barbara Interior Decor` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Barbara Interior Decor` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { property: 'og:image', content: image }, { name: 'twitter:card', content: 'summary_large_image' }, { name: 'twitter:image', content: image }] };
}
