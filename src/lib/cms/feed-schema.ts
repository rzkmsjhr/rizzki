/**
 * Keystatic schema for the rizzki.id bilingual feed.
 * Browser-safe: never reference process.env here.
 */
import { collection, fields } from '@keystatic/core';

export const feedCollection = collection({
  label: 'Feed',
  slugField: 'slug',
  path: 'src/content/feed/*',
  format: { data: 'json' },
  columns: ['slug', 'kind', 'publishedAt'],
  schema: {
    slug: fields.slug({
      name: {
        label: 'Title (CMS list)',
        description: 'Shown in the Keystatic list and used to auto-generate the URL slug below.',
        validation: { isRequired: true },
      },
    }),
    kind: fields.select({
      label: 'Type',
      options: [
        { label: 'Note', value: 'note' },
        { label: 'Article', value: 'article' },
        { label: 'Build log', value: 'build' },
        { label: 'Drop / release', value: 'drop' },
      ],
      defaultValue: 'note',
    }),
    publishedAt: fields.date({
      label: 'Publish date',
      validation: { isRequired: true },
    }),
    tags: fields.array(fields.text({ label: 'Tag' }), {
      label: 'Tags',
      itemLabel: (props) => props.value || 'Tag',
    }),
    pinned: fields.checkbox({
      label: 'Pin to top',
      defaultValue: false,
    }),
    draft: fields.checkbox({
      label: 'Draft',
      description: 'Drafts are hidden in production builds.',
      defaultValue: false,
    }),
    externalUrl: fields.text({
      label: 'External URL (optional)',
      description: 'Direct link to another site (no redirect stub).',
    }),
    en: fields.object(
      {
        title: fields.text({ label: 'Title (EN)', validation: { isRequired: true } }),
        summary: fields.text({ label: 'Summary (EN)', multiline: true }),
        body: fields.text({
          label: 'Body (EN)',
          description: 'Plain text paragraphs separated by blank lines. Lines starting with "## " become headings, "- " become bullet items.',
          multiline: true,
        }),
      },
      { label: 'English' }
    ),
    id: fields.object(
      {
        title: fields.text({ label: 'Title (ID)', validation: { isRequired: true } }),
        summary: fields.text({ label: 'Summary (ID)', multiline: true }),
        body: fields.text({
          label: 'Body (ID)',
          description: 'Paragraf teks biasa dipisahkan baris kosong. Baris diawali "## " menjadi subjudul, "- " menjadi poin.',
          multiline: true,
        }),
      },
      { label: 'Bahasa Indonesia' }
    ),
  },
});
