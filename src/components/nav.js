import { BadgeCheck, Camera, CodeXml, FolderKanban, GraduationCap, LayoutDashboard, Mail } from 'lucide-react';

export const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/skills', label: 'Skills', icon: CodeXml },
  { to: '/experience', label: 'Experience & Education', icon: GraduationCap },
  { to: '/certifications', label: 'Certifications', icon: BadgeCheck },
  { to: '/field-work', label: 'Field Work', icon: Camera },
  { to: '/contact', label: 'About & Contact', icon: Mail },
];
