import { clsx, type ClassValue } from "clsx"; import { twMerge } from "tailwind-merge";
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
export const site = { name:"Hom Nath Sharma", url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://homnathsharma.com", email:"learnwithhom@gmail.com", phone:"+9779856033110" };
