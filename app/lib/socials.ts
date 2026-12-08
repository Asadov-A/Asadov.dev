import type { IconType } from 'react-icons';
import { SiGithub, SiTelegram, SiInstagram, SiX } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa6';

export const EMAIL = 'asatovjam@gmail.com';

export interface Social {
  name: string;
  handle: string;
  url: string;
  icon?: IconType;
  mail?: boolean;
}

export const SOCIALS: Social[] = [
  { name: 'GitHub', handle: '@Asadov-A', url: 'https://github.com/Asadov-A', icon: SiGithub },
  { name: 'Telegram', handle: '@aasad_tg', url: 'https://t.me/aasad_tg', icon: SiTelegram },
  {
    name: 'LinkedIn',
    handle: 'Asadbek Asadov',
    url: 'https://www.linkedin.com/in/asadbek-asadov-a99a1a396/',
    icon: FaLinkedinIn,
  },
  { name: 'Instagram', handle: '@aasad_inst', url: 'https://www.instagram.com/aasad_inst/', icon: SiInstagram },
  { name: 'X', handle: '@aasad_x', url: 'https://x.com/aasad_x', icon: SiX },
  { name: 'Email', handle: EMAIL, url: `mailto:${EMAIL}`, mail: true },
];
