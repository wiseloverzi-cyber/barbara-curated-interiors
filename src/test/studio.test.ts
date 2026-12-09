import { describe, expect, it } from 'vitest';
import { bookingSchema } from '@/lib/booking-schema';
import { filterProjects, projects } from '@/lib/studio';
describe('Consultation requirements',()=>{
 const request={full_name:'Alex Example',email:'alex@example.com',phone:'+1 555 0100',service:'Bedroom Design',preferred_date:'2027-01-20',preferred_time:'10:30',location:'Austin',project_description:'A calm bedroom with natural materials.'};
 it('accepts a complete consultation request',()=>{expect(bookingSchema.safeParse(request).success).toBe(true)});
 it.each(['full_name','email','phone','service','preferred_date','preferred_time','location','project_description'])('requires %s',field=>{expect(bookingSchema.safeParse({...request,[field]:''}).success).toBe(false)});
});
describe('Portfolio categories',()=>{
 it('shows all projects without a category',()=>expect(filterProjects('All Projects')).toEqual(projects));
 it('shows only projects in the selected category',()=>{expect(filterProjects('Bedrooms')).toHaveLength(1);expect(filterProjects('Bedrooms').every(p=>p.category==='Bedrooms')).toBe(true)});
});
