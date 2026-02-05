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
  loveLetter: `From the moment I met you, my world became brighter. Every laugh we share, every moment together, feels like a beautiful dream I never want to wake up from.

You are my sunshine on cloudy days, my comfort when times are hard, and my greatest adventure. Your smile lights up my entire universe.

I can't imagine my life without you by my side. You make every ordinary moment extraordinary, and I fall more in love with you each passing day.

So here I am, asking you to be my Valentine — not just today, but for all the days to come.`,
  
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
  "Are you sure? My heart will cry 😭",
  "Even the stars are judging you 🌌",
  "I bought chocolates already 🍫",
  "This website took effort, please reconsider 😭",
  "Your smile is loading… don't cancel it 😌",
  "My heart just did a sad flip 💔",
  "The universe is disappointed 🪐",
  "Even my code is crying now 😢",
  "Pretty please with a cherry on top? 🍒",
  "I promise unlimited cuddles! 🤗"
];
