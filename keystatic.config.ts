import { config, fields, collection, singleton } from '@keystatic/core';
import { blogSingleton, postsCollection } from './src/lib/cms/blog-schema';
import { feedCollection } from './src/lib/cms/feed-schema';

declare const __KEYSTATIC_STORAGE_KIND__: string | undefined;
declare const __KEYSTATIC_REPO_OWNER__: string | undefined;
declare const __KEYSTATIC_REPO_NAME__: string | undefined;
declare const __KEYSTATIC_CLOUD_PROJECT__: string | undefined;

const buildDefines: Record<string, () => string> = {
  KEYSTATIC_STORAGE_KIND: () =>
    typeof __KEYSTATIC_STORAGE_KIND__ !== 'undefined' ? __KEYSTATIC_STORAGE_KIND__ : '',
  KEYSTATIC_REPO_OWNER: () =>
    typeof __KEYSTATIC_REPO_OWNER__ !== 'undefined' ? __KEYSTATIC_REPO_OWNER__ : '',
  KEYSTATIC_REPO_NAME: () =>
    typeof __KEYSTATIC_REPO_NAME__ !== 'undefined' ? __KEYSTATIC_REPO_NAME__ : '',
  KEYSTATIC_CLOUD_PROJECT: () =>
    typeof __KEYSTATIC_CLOUD_PROJECT__ !== 'undefined' ? __KEYSTATIC_CLOUD_PROJECT__ : '',
};

// Safe check for process.env in server, browser, and Cloudflare Workers environments
const getEnvVar = (key: string): string => {
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return process.env[key]!;
  }
  try {
    const metaVal = (import.meta as any).env?.[key];
    if (metaVal) return metaVal;
  } catch {
    // ignore
  }
  return buildDefines[key]?.() || '';
};

const storageMode = (getEnvVar('KEYSTATIC_STORAGE_KIND') as 'local' | 'github' | 'cloud') || 'local';
const repoOwner = getEnvVar('KEYSTATIC_REPO_OWNER');
const repoName = getEnvVar('KEYSTATIC_REPO_NAME');
const cloudProject = getEnvVar('KEYSTATIC_CLOUD_PROJECT');

export default config({
  storage:
    storageMode === 'github' && repoOwner && repoName
      ? {
          kind: 'github',
          repo: `${repoOwner}/${repoName}` as `${string}/${string}`,
        }
      : storageMode === 'cloud'
      ? {
          kind: 'cloud',
        }
      : {
          kind: 'local',
        },
  ...(cloudProject ? { cloud: { project: cloudProject } } : {}),
  collections: {
    pages: collection({
      label: 'Pages',
      slugField: 'slug',
      path: 'src/content/pages/*',
      format: { data: 'json' },
      schema: {
        slug: fields.slug({ name: { label: 'Slug' } }),
        title: fields.text({ label: 'Page Title', validation: { isRequired: true } }),
        description: fields.text({ label: 'Meta Description', multiline: true }),
        seo: fields.object(
          {
            schemaType: fields.select({
              label: 'Page Type (structured data)',
              options: [
                { label: 'Web Page', value: 'WebPage' },
                { label: 'About Page', value: 'AboutPage' },
                { label: 'Contact Page', value: 'ContactPage' },
                { label: 'Collection / Listing Page', value: 'CollectionPage' },
                { label: 'FAQ Page', value: 'FAQPage' },
              ],
              defaultValue: 'WebPage',
            }),
            ogImage: fields.text({ label: 'Social Share Image' }),
            noindex: fields.checkbox({ label: 'Hide from search engines', defaultValue: false }),
            faqs: fields.array(
              fields.object({
                question: fields.text({ label: 'Question' }),
                answer: fields.text({ label: 'Answer', multiline: true }),
              }),
              { label: 'FAQ structured data', itemLabel: (props) => props.fields.question.value || 'Question' }
            ),
          },
          { label: 'SEO & Structured Data' }
        ),
        sections: fields.blocks(
          {
            hero: {
              label: 'Hero',
              schema: fields.object({
                title: fields.text({ label: 'Headline', validation: { isRequired: true } }),
                subtitle: fields.text({ label: 'Subtitle', multiline: true }),
                layout: fields.select({
                  label: 'Layout Variant',
                  options: [
                    { label: 'Centered Hero', value: 'centered' },
                    { label: 'Minimal Editorial', value: 'minimal' },
                    { label: 'Split Content (Text Left, Visual Right)', value: 'split-right' },
                    { label: 'Split Content (Visual Left, Text Right)', value: 'split-left' },
                  ],
                  defaultValue: 'centered',
                }),
                primaryCtaText: fields.text({ label: 'Primary CTA Text' }),
                primaryCtaLink: fields.text({ label: 'Primary CTA Link' }),
              }),
            },
            richText: {
              label: 'Rich Text / Content Block',
              schema: fields.object({
                title: fields.text({ label: 'Title' }),
                body: fields.text({ label: 'Body', multiline: true }),
              }),
            },
          },
          {
            label: 'Page Sections',
          }
        ),
      },
    }),
    feed: feedCollection,
    posts: postsCollection,
  },
  singletons: {
    blog: blogSingleton,
    siteSettings: singleton({
      label: 'Site Settings',
      path: 'src/content/settings/site',
      format: { data: 'json' },
      schema: {
        agencyName: fields.text({ label: 'Website Name', defaultValue: 'rizzki.id' }),
        tagline: fields.text({ label: 'Tagline (EN)' }),
        taglineId: fields.text({ label: 'Tagline (ID)' }),
        contactEmail: fields.text({ label: 'Contact Email' }),
        contactPhone: fields.text({ label: 'Phone' }),
        whatsappUrl: fields.text({ label: 'WhatsApp URL (e.g. https://wa.me/6282141664133)' }),
        whatsappLabel: fields.text({ label: 'WhatsApp Display Label (e.g. wa.me/+6282141664133)' }),
        location: fields.text({ label: 'Location' }),
        siteDescription: fields.text({ label: 'Site Description (EN)', multiline: true }),
        siteDescriptionId: fields.text({ label: 'Site Description (ID)', multiline: true }),
        bioEn: fields.text({ label: 'Short Bio (EN)', multiline: true }),
        bioId: fields.text({ label: 'Short Bio (ID)', multiline: true }),
        defaultOgImage: fields.text({ label: 'Default Social Share Image' }),
        socialProfiles: fields.array(fields.url({ label: 'Profile URL' }), {
          label: 'Social Profiles',
          itemLabel: (props) => props.value || 'Profile',
        }),
      },
    }),
    redirects: singleton({
      label: 'Redirects',
      path: 'src/content/settings/redirects',
      format: { data: 'json' },
      schema: {
        rules: fields.array(
          fields.object({
            from: fields.text({ label: 'From path', validation: { isRequired: true } }),
            to: fields.text({ label: 'To path or URL', validation: { isRequired: true } }),
            permanent: fields.checkbox({ label: 'Permanent (301)', defaultValue: true }),
          }),
          {
            label: 'Redirect rules',
            itemLabel: (props) => (props.fields.from.value || '?') + ' → ' + (props.fields.to.value || '?'),
          }
        ),
      },
    }),
    navigation: singleton({
      label: 'Header & Footer Navigation',
      path: 'src/content/settings/navigation',
      format: { data: 'json' },
      schema: {
        links: fields.array(
          fields.object({
            label: fields.text({ label: 'Label' }),
            href: fields.text({ label: 'URL Path' }),
          }),
          {
            label: 'Header Links',
            itemLabel: (props) => props.fields.label.value || 'Link',
          }
        ),
        ctaButton: fields.object(
          {
            label: fields.text({ label: 'CTA Label' }),
            href: fields.text({ label: 'CTA URL' }),
          },
          { label: 'Header CTA Button' }
        ),
        footerNotice: fields.text({ label: 'Footer Copyright & Notice' }),
      },
    }),
  },
});
