import { LuHouse, LuBriefcase, LuMonitorSmartphone, LuContact, LuCode } from 'react-icons/lu'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'

// In-page sections. Each `href` matches a section id in src/components/sections.
export const sectionLinks = [
  { id: 'intro', label: 'Home', href: '#intro', icon: LuHouse },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio', icon: LuBriefcase },
  { id: 'skills', label: 'Skills', href: '#skills', icon: LuMonitorSmartphone },
  { id: 'contact', label: 'Contact', href: '#contact', icon: LuContact },
]

// Profiles on other sites; these open in a new tab.
export const socialLinks = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/vatsal-arya/', icon: FaLinkedinIn },
  { id: 'github', label: 'GitHub', href: 'https://github.com/vatsalarya', icon: FaGithub },
  { id: 'codechef', label: 'CodeChef', href: 'https://www.codechef.com/users/vatsalarya1', icon: LuCode },
]
