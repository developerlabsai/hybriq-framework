/**
 * Section data loading utilities for screen designs
 *
 * File structure:
 * - src/sections/[section-id]/[PageName].tsx  - Screen design pages
 * - src/sections/[section-id]/data.json       - Sample data (optional)
 */

import type { ComponentType } from 'react'

export interface ScreenDesignInfo {
  name: string
  path: string
  componentName: string
}

export interface SectionScreenData {
  sectionId: string
  screenDesigns: ScreenDesignInfo[]
}

// Load screen design components from src/sections lazily
const screenDesignModules = import.meta.glob('/src/sections/*/*.tsx') as Record<
  string,
  () => Promise<{ default: ComponentType }>
>

// Load data.json files from src/sections at build time
const dataFiles = import.meta.glob('/src/sections/*/data.json', {
  eager: true,
}) as Record<string, { default: Record<string, unknown> }>

/**
 * Extract section ID from a src/sections file path
 * e.g., "/src/sections/auth/LoginPage.tsx" -> "auth"
 */
function extractSectionId(path: string): string | null {
  const match = path.match(/\/src\/sections\/([^/]+)\//)
  return match?.[1] || null
}

/**
 * Extract screen design name from a file path
 * e.g., "/src/sections/auth/LoginPage.tsx" -> "LoginPage"
 */
function extractScreenDesignName(path: string): string | null {
  const match = path.match(/\/src\/sections\/[^/]+\/([^/]+)\.tsx$/)
  // Skip files that start with lowercase (likely utilities/components)
  const name = match?.[1]
  if (name && /^[A-Z]/.test(name)) {
    return name
  }
  return null
}

/**
 * Get screen designs for a specific section
 */
export function getSectionScreenDesigns(sectionId: string): ScreenDesignInfo[] {
  const screenDesigns: ScreenDesignInfo[] = []
  const prefix = `/src/sections/${sectionId}/`

  for (const path of Object.keys(screenDesignModules)) {
    if (path.startsWith(prefix)) {
      const name = extractScreenDesignName(path)
      if (name) {
        screenDesigns.push({
          name,
          path,
          componentName: name,
        })
      }
    }
  }

  return screenDesigns
}

/**
 * Load screen design component dynamically
 */
export function loadScreenDesignComponent(
  sectionId: string,
  screenDesignName: string
): (() => Promise<{ default: ComponentType }>) | null {
  const path = `/src/sections/${sectionId}/${screenDesignName}.tsx`
  return screenDesignModules[path] || null
}

/**
 * Load sample data for a section
 */
export function loadSectionData(sectionId: string): Record<string, unknown> | null {
  const path = `/src/sections/${sectionId}/data.json`
  return dataFiles[path]?.default || null
}

/**
 * Check if a section has screen designs
 */
export function hasSectionScreenDesigns(sectionId: string): boolean {
  return getSectionScreenDesigns(sectionId).length > 0
}

/**
 * Get all section IDs that have screen designs
 */
export function getAllSectionIds(): string[] {
  const ids = new Set<string>()

  for (const path of Object.keys(screenDesignModules)) {
    const id = extractSectionId(path)
    if (id) ids.add(id)
  }

  return Array.from(ids)
}

/**
 * Get all screen design data for a section
 */
export function getSectionScreenData(sectionId: string): SectionScreenData {
  return {
    sectionId,
    screenDesigns: getSectionScreenDesigns(sectionId),
  }
}
