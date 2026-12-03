import type { Testimonial } from "@/lib/redesign/types/testimonial";
import { slugify } from "@/lib/redesign/utils/text";

/**
 * Verified customers supplied by the client.
 * DO NOT edit names, services, cities or states.
 * No written quotes have been supplied — do not add any unless the customer provided them.
 *
 * Photos: original customer photos live in /public/assets/testimonials/images/
 * named after the customer (e.g. gopi-kato.jpg) and are picked up automatically.
 * A missing file falls back to the customer's initials. `imagePosition` sets the
 * focal point of the 4:5 portrait crop so faces stay visible.
 */
const customers: Array<Omit<Testimonial, "id">> = [
  {
    fullName: "Gopi Kato",
    service: "Tatkal Passport",
    pages: 36,
    city: "West Siang",
    state: "Arunachal Pradesh",
    imagePosition: "center 40%",
  },
  {
    fullName: "Supratik Nag",
    service: "Normal Passport",
    pages: 36,
    city: "Darjiling",
    state: "West Bengal",
    imagePosition: "center 100%",
  },
  {
    fullName: "Jacob Paron",
    service: "Tatkal Passport",
    pages: 60,
    city: "East Siang",
    state: "Arunachal Pradesh",
    imagePosition: "center 30%",
  },
  {
    fullName: "Brajmohan Singh",
    service: "Normal Passport",
    pages: 36,
    city: "Hardoi",
    state: "Uttar Pradesh",
    imagePosition: "center 15%",
  },
  {
    fullName: "Mugala Saul",
    service: "Normal Passport",
    pages: 36,
    city: "KarimNagar",
    state: "Telangana",
    imagePosition: "center 70%",
  },
  {
    fullName: "Jitendra Anand Jha",
    service: "Tatkal Passport",
    pages: 36,
    city: "Thane",
    state: "Maharashtra",
    imagePosition: "center 35%",
  },
  {
    fullName: "Rajesh Kumar Palai",
    service: "Normal Passport",
    pages: 36,
    city: "Cuttack",
    state: "Odisha",
    imagePosition: "center 50%",
  },
  {
    fullName: "Ankur",
    service: "Tatkal Passport",
    pages: 36,
    city: "North East Delhi",
    state: "Delhi",
    imagePosition: "center 35%",
  },
  // Added Nov 2026 from the client's customer list. Two entries had city and state swapped
  // in the source (Mahesha G, Patil Dayanand Santaram) and are corrected here.
  {
    fullName: "Rajesh Kumar Negi",
    service: "Normal Passport",
    pages: 60,
    city: "Shimla",
    state: "Himachal Pradesh",
    imagePosition: "center 35%",
  },
  {
    fullName: "Manohar Singh Naruka",
    service: "Normal Passport",
    pages: 36,
    city: "Jodhpur",
    state: "Rajasthan",
    imagePosition: "center 35%",
  },
  {
    fullName: "Rahul Chourasiya",
    service: "Normal Passport",
    pages: 36,
    city: "Jodhpur",
    state: "Rajasthan",
    imagePosition: "center 35%",
  },
  {
    fullName: "Ashutosh Mahajan",
    service: "Normal Passport",
    pages: 36,
    city: "Amritsar",
    state: "Punjab",
    imagePosition: "center 35%",
  },
  {
    fullName: "Mahesha G",
    service: "Tatkal Passport",
    pages: 60,
    city: "Tumkur",
    state: "Karnataka",
    imagePosition: "center 35%",
  },
  {
    fullName: "Patil Dayanand Santaram",
    service: "Tatkal Passport",
    pages: 36,
    city: "Kolhapur",
    state: "Maharashtra",
    imagePosition: "center 35%",
  },
  {
    fullName: "Lenkappa",
    service: "Tatkal Passport",
    pages: 36,
    city: "Tumkur",
    state: "Karnataka",
    imagePosition: "center 35%",
  },
  {
    fullName: "Amol Kamble",
    service: "Normal Passport",
    pages: 36,
    city: "Chandrapur",
    state: "Maharashtra",
    imagePosition: "center 35%",
  },
  {
    fullName: "Vikas Kumar",
    service: "Tatkal Passport",
    pages: 36,
    city: "Lucknow",
    state: "Uttar Pradesh",
    imagePosition: "center 35%",
  },
  {
    fullName: "Jugal Kishore",
    service: "Normal Passport",
    pages: 36,
    city: "Jaipur",
    state: "Rajasthan",
    imagePosition: "center 35%",
  },
  {
    fullName: "Narendra Singh",
    service: "Normal Passport",
    pages: 36,
    city: "Rajsamand",
    state: "Rajasthan",
    imagePosition: "center 35%",
  },
  {
    fullName: "Mridul Dey",
    service: "Normal Passport",
    pages: 36,
    city: "South Tripura",
    state: "Tripura",
    imagePosition: "center 35%",
  },
  {
    fullName: "Sahil Mehta",
    service: "Tatkal Passport",
    pages: 36,
    city: "Shimla",
    state: "Himachal Pradesh",
    imagePosition: "center 35%",
  },
  {
    fullName: "Dinesh Beradiya",
    service: "Tatkal Passport",
    pages: 36,
    city: "Mumbai",
    state: "Maharashtra",
    imagePosition: "center 35%",
  },
  // {
  //   fullName: "Sandeep Kumar",
  //   service: "Normal Passport",
  //   pages: 36,
  //   city: "North West Delhi",
  //   state: "Delhi",
  //   imagePosition: "center 35%",
  // },
  // {
  //   fullName: "Bhupendra Goyal",
  //   service: "Normal Passport",
  //   pages: 36,
  //   city: "Barwani",
  //   state: "Madhya Pradesh",
  //   imagePosition: "center 35%",
  // },
  // {
  //   fullName: "Dhiran N Khatri",
  //   service: "Normal Passport",
  //   pages: 36,
  //   city: "Chennai",
  //   state: "Tamil Nadu",
  //   imagePosition: "center 35%",
  // },
  // {
  //   fullName: "Vinod Prakash",
  //   service: "Normal Passport",
  //   pages: 36,
  //   city: "Dehradun",
  //   state: "Uttarakhand",
  //   imagePosition: "center 35%",
  // },
  // {
  //   fullName: "Ramesh Chand Swami",
  //   service: "Normal Passport",
  //   pages: 36,
  //   city: "KARAULI",
  //   state: "Rajasthan",
  //   imagePosition: "center 35%",
  // },
  // {
  //   fullName: "B Siva Kumar",
  //   service: "Normal Passport",
  //   pages: 36,
  //   city: "Chittoor",
  //   state: "Andhra Pradesh",
  //   imagePosition: "center 35%",
  // },
  // {
  //   fullName: "Asadul Islam",
  //   service: "Normal Passport",
  //   pages: 36,
  //   city: "Bongaigaon",
  //   state: "Assam",
  //   imagePosition: "center 35%",
  // },
  // {
  //   fullName: "Tanmay Das",
  //   service: "Normal Passport",
  //   pages: 36,
  //   city: "North 24 Parganas",
  //   state: "West Bengal",
  //   imagePosition: "center 35%",
  // },
];

export const TESTIMONIAL_IMAGE_DIR = "/assets/testimonials/images";

export const testimonials: Testimonial[] = customers.map((c) => {
  const slug = slugify(c.fullName);
  return {
    ...c,
    id: slug,
    imageUrl: c.imageUrl ?? `${TESTIMONIAL_IMAGE_DIR}/${slug}.jpg`,
  };
});
