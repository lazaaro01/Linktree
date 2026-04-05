import type { LinkItemData, SocialLinkData } from '@/types/link'
import profileAvatar from '@/assets/profile-avatar.svg'

export const profile = {
  name: 'Lázaro Vasconcelos',
  subtitle: 'Desenvolvedor Fullstack Pleno | Tech Lead',
  image: profileAvatar
}

export const links: LinkItemData[] = [
  {
    label: 'SECOMP 2025: ESCALABILIDADE DE APLICAÇÕES',
    url: 'https://www.linkedin.com/posts/l%C3%A1zaro-vasconcelos-87a968287_palestra-microserviaexos-monolaedtica-activity-7392889838842064898-cCrD',
    icon: 'pi pi-megaphone'
  },
  {
    label: 'SIRTEC: IA E O FUTURO DO TRABALHO',
    url: 'https://www.linkedin.com/posts/l%C3%A1zaro-vasconcelos-87a968287_inteligaeanciaartificial-futurodotrabalho-activity-7336055857811492864-OJby',
    icon: 'pi pi-cog'
  },
  {
    label: 'COMO TOMAR DECISÕES DE ARQUITETURA',
    url: 'https://medium.com/@lazarov/como-tomar-decis%C3%B5es-de-arquitetura-de-software-em-equipe-d46f00d8f949',
    icon: 'pi pi-book'
  },
  {
    label: 'PORTFÓLIO: FULL STACK DEVELOPER',
    url: 'https://lazarov-portifolio.vercel.app/',
    icon: 'pi pi-code'
  },
  {
    label: 'TECH TOOLS HUB: FERRAMENTAS OPEN SOURCE',
    url: 'https://tech-tools-hub.vercel.app/',
    icon: 'pi pi-wrench'
  }
]

export const socialLinks: SocialLinkData[] = [
  {
    label: 'GitHub',
    url: 'https://github.com/lazaaro01',
    icon: 'pi pi-github'
  },
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/lazaaro___/',
    icon: 'pi pi-instagram'
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/l%C3%A1zaro-vasconcelos-87a968287/',
    icon: 'pi pi-linkedin'
  }
]
