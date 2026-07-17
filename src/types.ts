export interface Property {
  id: string;
  title: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  address: string;
  image: string;
  type: "house" | "condo" | "estate" | "penthouse";
  neighborhood: string;
}

export interface Testimonial {
  id: string;
  rating: number;
  quote: string;
  clientName: string;
  propertyType: string;
  location: string;
  date: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: "buying" | "selling" | "both" | "other";
  message: string;
}
