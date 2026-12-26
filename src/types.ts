export type ScreenId =
  | 'INTRO'
  | 'MENU'
  | 'PROFILE'
  | 'PROJECTS'
  | 'SKILLS'
  | 'EDUCATION'
  | 'EXPERIENCE'
  | 'CONTACT';

export interface MenuOption {
  id: Exclude<ScreenId, 'INTRO' | 'MENU'>;
  bt3Title: string;     // Nombre estilo Budokai Tenkaichi 3
  realTitle: string;    // Nombre profesional para reclutadores
  description: string;  // Breve resumen que saldrá en la vista previa
}