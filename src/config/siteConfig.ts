// ═══════════════════════════════════════════════════════════════════════════
// 💝 VALENTINE PROPOSAL WEBSITE CONFIGURATION
// ═══════════════════════════════════════════════════════════════════════════
// Customize this file to personalize your proposal!

import memory1 from '@/assets/memory-1.jpg';
import memory2 from '@/assets/memory-2.jpg';
import memory3 from '@/assets/memory-3.jpg';

export type ThemeType = 'dark-romantic' | 'pastel-love' | 'cinematic-gold';

export interface SiteConfig {
  girlfriendName: string;
  yourName: string;
  loveLetter: string;
  photos: {
    url: string;
    caption: string;
  }[];
  theme: ThemeType;
  musicUrl?: string;
  contactHandle?: string;
}

export const siteConfig: SiteConfig = {
  // 💕 Her name - will appear in headlines
  girlfriendName: "My Love",
  
  // 💌 Your name - signs the love letter
  yourName: "Your Secret Admirer",
  
  // 📝 Your heartfelt love letter
  loveLetter: `From the moment I met you, my world became brighter. Every laugh we share, every moment together, `,
  
  // 📸 Your favorite photos together (replace with your own!)
  photos: [
    {
      url: memory1,
      caption: "Our first memory 💫"
    },
    {
      url: memory2, 
      caption: "Best day ever 🌟"
    },
    {
      url: memory3,
      caption: "Always you ❤️"
    }
  ],
  
  // 🎨 Default theme: 'dark-romantic' | 'pastel-love' | 'cinematic-gold'
  theme: 'dark-romantic',
  
  // 🎵 Optional: Background music URL (mp3)
  musicUrl: undefined,
  
  // 📱 Your contact handle for the business section
  contactHandle: "@yourusername"
};

// 😅 Funny reasons when she clicks "No"
export const noButtonReasons = [
  "Are you sure? My heart just skipped a beat 😢",
  "Okay but… what about our future coffee dates? ☕",
  "That ‘No’ hurt more than leg day 💔",
  "I already told my mom about you 😭",
  "Plot twist: You actually meant YES 😌",
  "Even Netflix wants us to watch together 🎬",
  "My hoodie is already yours, you know 👕",
  "The universe shipped us… don’t fight destiny ✨",
  "I practiced saying your name today 🫶",
  "Last chance… I brought chocolates 🍫",
];