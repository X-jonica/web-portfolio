export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
  rating?: number;
}

/**
 * Témoignages reçus de clients pour qui des sites ont été fabriqués.
 * Ce sont des commanditaires qui ont exprimé leurs besoins et validé le résultat.
 */
export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Frédéric Landy",
    role: "Client",
    company: "AgroEsthet",
    content: "Magnifique le site, merci",
    rating: 5,
  },
  {
    id: "test-2",
    name: "Sophie Moreau",
    role: "Cliente",
    company: "MadAtlas",
    content: "C'est très bien comme ça",
    rating: 5,
  },
];
