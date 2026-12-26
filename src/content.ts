// Reads and checks the editable files in src/content. A mistake there stops the
// build with a readable message, so the live site keeps its last good version.
import { load } from 'js-yaml';
import { z } from 'astro/zod';
import type { ImageMetadata } from 'astro';
import settingsText from './content/settings.yaml?raw';
import servicesText from './content/services.yaml?raw';
import galleryText from './content/gallery.yaml?raw';
import questionsText from './content/questions.yaml?raw';
import resourcesText from './content/resources.yaml?raw';

function read<T extends z.ZodType>(file: string, text: string, schema: T): z.infer<T> {
  try {
    return schema.parse(load(text));
  } catch (error) {
    throw new Error(`There is a problem in src/content/${file}:\n${(error as Error).message}`);
  }
}

const text = z.string().min(1);

export const settings = read('settings.yaml', settingsText, z.object({
  name: text, owner: text, phone: text, email: text, facebook: text,
  headline: text, intro: text, description: text,
  credentials: z.array(text), founded: text,
  form_key: z.string().nullish(),
}));
export const services = read('services.yaml', servicesText, z.array(text));
export const questions = read('questions.yaml', questionsText, z.array(z.object({ question: text, answer: text })));
export const resources = read('resources.yaml', resourcesText, z.array(z.object({ name: text, link: text, about: text })));

const files = import.meta.glob<{ default: ImageMetadata }>('./assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', { eager: true });

export function photo(name: string): ImageMetadata {
  const match = files[`./assets/photos/${name}`];
  if (!match) throw new Error(`Photo "${name}" was not found in src/assets/photos. Check the spelling, including capital letters.`);
  return match.default;
}

export const gallery = read('gallery.yaml', galleryText, z.array(z.object({
  title: text,
  photos: z.array(z.object({ photo: text, caption: text, alt: text })).min(1),
})));

export const telHref = `tel:+1${settings.phone.replace(/\D/g, '')}`;
export const mailHref = `mailto:${settings.email}`;
export const path = (to = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${to}`;
