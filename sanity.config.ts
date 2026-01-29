import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { visionTool } from '@sanity/vision'
import { media } from 'sanity-plugin-media'
import { schemaTypes } from './src/sanity/schemas'
import { structure } from './src/sanity/structure'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!

export default defineConfig({
  name: 'ceylon-food-corner',
  title: 'Ceylon Food Corner',
  
  projectId,
  dataset,
  
  basePath: '/studio',
  
  plugins: [
    deskTool({
      structure,
    }),
    visionTool({
      defaultApiVersion: '2024-01-01',
    }),
    media(),
  ],
  
  schema: {
    types: schemaTypes,
  },
})
