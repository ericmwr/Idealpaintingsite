/**
 * PaintFactor Translation Layer
 * 
 * Converts internal PaintFactor identifiers to homeowner-readable descriptions.
 * This is the ONLY place where internal identifiers are mapped to display text.
 * 
 * DYNAMIC ARCHITECTURE: When this moves to the database, the portal UI won't change.
 * New spec families, tasks, and modifiers just need new translation rows.
 */

// Task translations — internal task IDs → what the homeowner sees
export const taskTranslations: Record<string, string> = {
  // Exterior Prep
  "TSK_EXT_PRESSURE_WASH": "Power washing to remove contaminants",
  "TSK_EXT_SCRAPE_FEATHER": "Scraping and feathering loose paint",
  "TSK_EXT_SAND_DEGLOSS": "Sanding to promote adhesion",
  "TSK_EXT_SPOT_PRIME": "Spot-priming bare areas with bonding primer",
  "TSK_EXT_FULL_PRIME": "Full primer coat for substrate sealing",
  "TSK_EXT_CAULK_SEAL": "Caulking gaps and sealing joints",
  "TSK_EXT_MASK_PROTECT": "Masking and surface protection",
  
  // Exterior Coating
  "TSK_EXT_SPRAY_APPLY": "Spray application of finish coat",
  "TSK_EXT_BACK_BRUSH": "Back-brushing for adhesion and substrate sealing",
  "TSK_EXT_BACK_ROLL": "Back-rolling for even coverage and adhesion",
  "TSK_EXT_BRUSH_CUT": "Brush-cutting edges and detail areas",
  "TSK_EXT_SECOND_COAT": "Second finish coat for full coverage and protection",
  
  // Interior Prep
  "TSK_INT_CLEAN_SURFACE": "Surface cleaning and decontamination",
  "TSK_INT_SAND_SCUFF": "Sanding and scuffing for adhesion",
  "TSK_INT_FILL_PATCH": "Filling holes and patching imperfections",
  "TSK_INT_PRIME_STAIN": "Stain-blocking primer application",
  "TSK_INT_PRIME_ADHESION": "Adhesion-promoting primer application",
  "TSK_INT_MASK_PROTECT": "Masking and surface protection",
  
  // Interior Coating
  "TSK_INT_ROLL_WALLS": "Rolling walls for even coverage",
  "TSK_INT_BRUSH_TRIM": "Brush-cutting trim and edges",
  "TSK_INT_SPRAY_CABINETS": "Spray finishing cabinets",
  "TSK_INT_SECOND_COAT": "Second coat application",
};

// Quality tier translations
export const qualityTierTranslations: Record<string, { name: string; description: string }> = {
  "QT2": { name: "Standard", description: "Clean, professional finish with standard preparation" },
  "QT3": { name: "Enhanced", description: "Additional prep steps and attention to surface quality" },
  "QT4": { name: "Premium", description: "Full surface preparation, sanding between coats, premium products" },
  "QT5": { name: "Fine Finish", description: "Raking light inspection, meticulous sanding, flawless coverage" },
  "QT6": { name: "Showroom", description: "Museum-quality preparation and application, zero visible imperfections" },
};

// Substrate state translations
export const substrateStateTranslations: Record<string, string> = {
  "SS_INT_SOUND_PAINT": "Previously painted surface in good condition",
  "SS_INT_MINOR_DAMAGE": "Previously painted surface with minor wear",
  "SS_INT_MODERATE_DAMAGE": "Previously painted surface needing moderate repair",
  "SS_INT_HEAVY_DAMAGE": "Surface with significant damage requiring extensive prep",
  "SS_INT_SMOKE_DAMAGE": "Smoke-damaged surface requiring specialized treatment",
  "SS_1": "Exterior surface in good condition",
  "SS_2": "Exterior surface with minor weathering",
  "SS_3": "Exterior surface with moderate deterioration",
  "SS_4": "Exterior surface with significant prep needs",
  "SS_5": "Exterior surface requiring full restoration prep",
};

// Module phase translations
export const modulePhaseTranslations: Record<string, string> = {
  "PHASE_PREP": "Preparation",
  "PHASE_PRIME": "Priming",
  "PHASE_COAT": "Finish Coating",
  "PHASE_PROTECT": "Protection Setup",
  "PHASE_CLEANUP": "Final Cleanup",
};

/**
 * Translate a PaintFactor identifier to homeowner-readable text.
 * Returns the original ID if no translation exists (graceful fallback).
 */
export function translate(category: 'task' | 'quality' | 'substrate' | 'phase', id: string): string {
  switch (category) {
    case 'task':
      return taskTranslations[id] ?? id;
    case 'quality':
      return qualityTierTranslations[id]?.name ?? id;
    case 'substrate':
      return substrateStateTranslations[id] ?? id;
    case 'phase':
      return modulePhaseTranslations[id] ?? id;
    default:
      return id;
  }
}

/**
 * Get full quality tier info (name + description).
 */
export function getQualityTierInfo(tierId: string) {
  return qualityTierTranslations[tierId] ?? { name: tierId, description: "Custom quality specification" };
}
