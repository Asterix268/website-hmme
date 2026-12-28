'use client'

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './src/sanity/schema'

const ID_PENGATURAN = 'pengaturan'

export default defineConfig({
  title: 'HMME ITB',
  basePath: '/studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'belumdiisi',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  schema: {
    types: schemaTypes,
    // Pengaturan hanya satu dokumen, jadi tidak muncul di tombol "buat baru".
    templates: (daftar) => daftar.filter((t) => t.schemaType !== ID_PENGATURAN),
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Isi website')
          .items([
            S.listItem()
              .title('Pengaturan & profil')
              .id(ID_PENGATURAN)
              .child(S.document().schemaType(ID_PENGATURAN).documentId(ID_PENGATURAN)),
            S.divider(),
            ...S.documentTypeListItems().filter((i) => i.getId() !== ID_PENGATURAN),
          ]),
    }),
    visionTool(),
  ],
})
