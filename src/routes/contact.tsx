import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { pageHead } from '@/lib/studio';
import { ContactDetails, ContactActions } from '@/components/studio';

export const Route = createFileRoute('/contact')({
  head: () => pageHead('Contact Us', 'Contact Barbara Interior Decor by phone or email to discuss your space and interior design needs.'),
  component: Contact,
});

function Contact() {
  return <main><section className="page-intro"><span className="eyebrow">GET IN TOUCH</span><h1>Let's talk about<br/><em>your space.</em></h1><p>Contact Barbara Interior Decor to begin your design journey.</p></section><section className="section contact-section"><span className="eyebrow">BARBARA INTERIOR DECOR</span><h2>A personal connection.<br/><em>A beautiful beginning.</em></h2><ContactDetails/><ContactActions/><Link to="/consultation" className="text-link">Book a Consultation <ArrowUpRight size={16}/></Link></section></main>;
}