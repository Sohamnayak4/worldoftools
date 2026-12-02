import { type Limit, type LimitId, limits } from "./limits";

// One page per platform, answering "what is the X file size limit". Every
// number comes from lib/limits.ts, which holds the official source and the
// date it was checked. The text here only explains and links to tools.

export type LimitPage = {
  slug: string;
  // Short platform name used in lists, such as "Discord".
  platform: string;
  primaryKeyword: string;
  title: string;
  h1: string;
  metaDescription: string;
  // One or two plain sentences with the numbers, written to be quoted.
  shortAnswer: string;
  // Limits shown in the table, first one is the main limit.
  limitIds: LimitId[];
  // What to do when a file is too big. Plain steps.
  tips: string[];
  // Tools that get a file under the limit.
  toolSlugs: string[];
  faqs: { q: string; a: string }[];
  updatedAt: string;
};

export const LIMIT_PAGES: LimitPage[] = [
  {
    slug: "discord-file-size-limit",
    platform: "Discord",
    primaryKeyword: "discord file size limit",
    title: "Discord file size limit: 20 MB free, 50 MB and 1 GB",
    h1: "Discord file size limit",
    metaDescription:
      "The Discord file size limit is 20 MB without Nitro, 50 MB with Nitro Basic and 1 GB with Nitro. Sourced from Discord's help page, with the date checked.",
    shortAnswer:
      "The Discord file size limit is 20 MB per file without Nitro. Nitro Basic raises it to 50 MB and Nitro raises it to 1 GB.",
    limitIds: ["discordFree", "discordNitroBasic", "discordNitro"],
    tips: [
      "Compress the video to a target under 20 MB. The Discord tool here starts at that number.",
      "Trim the clip to the part you want to share. A shorter video needs fewer megabytes.",
      "For a picture, compress it to a smaller size in KB. Photos rarely need to be more than a few MB.",
      "If the file must stay full quality, upload it to a cloud drive and paste the link instead.",
    ],
    toolSlugs: ["compress-video-for-discord", "trim-video", "compress-image", "compress-mp3"],
    faqs: [
      {
        q: "What is the max file size on Discord without Nitro?",
        a: "20 MB per file. Discord raised it from 10 MB in August 2026. Anything larger is refused before it uploads.",
      },
      {
        q: "How big can a file be with Discord Nitro?",
        a: "Nitro allows files up to 1 GB. Nitro Basic allows up to 50 MB.",
      },
      {
        q: "How do I send a video bigger than 20 MB on Discord?",
        a: "Compress it to under 20 MB first. Pick the video in the Discord compressor, keep the 20 MB target, and upload the MP4 it makes.",
      },
      {
        q: "Does Discord compress my video for me?",
        a: "Discord checks the size before anything else, so a file over the limit is refused. Making it smaller is up to you.",
      },
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "whatsapp-video-size-limit",
    platform: "WhatsApp",
    primaryKeyword: "whatsapp video size limit",
    title: "WhatsApp video size limit: 100 MB, 64 MB and 2 GB",
    h1: "WhatsApp video size limit",
    metaDescription:
      "The WhatsApp video size limit is 100 MB at 720p on faster connections and 64 MB at 480p on slower ones. Documents can be 2 GB. Sourced and dated.",
    shortAnswer:
      "WhatsApp sends videos up to 100 MB at 720p on a faster connection and up to 64 MB at 480p on a slower one. Any file sent as a document can be up to 2 GB.",
    limitIds: ["whatsappVideoFast", "whatsappVideoSlow", "whatsappDocument"],
    tips: [
      "Compress the video to 64 MB. That size goes through on slow and fast connections alike.",
      "Trim it to the part you need. A shorter clip is a smaller file.",
      "To keep full quality, send the video as a document instead of as media. Documents can be up to 2 GB.",
    ],
    toolSlugs: ["compress-video-for-whatsapp", "trim-video", "compress-video-to-size", "mov-to-mp4"],
    faqs: [
      {
        q: "What is the maximum video size on WhatsApp?",
        a: "100 MB at 720p when your connection is faster, and 64 MB at 480p when it is slower. That is for videos sent as media.",
      },
      {
        q: "How do I send a long video on WhatsApp?",
        a: "Compress it to 64 MB, or trim it to a shorter clip. Or send it as a document, which WhatsApp allows up to 2 GB.",
      },
      {
        q: "Why does WhatsApp lower my video quality?",
        a: "Videos sent as media are kept to 720p or 480p depending on your connection. Sending the file as a document keeps it as it is.",
      },
      {
        q: "What is the WhatsApp document size limit?",
        a: "2 GB for any file sent as a document.",
      },
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "gmail-attachment-size-limit",
    platform: "Gmail",
    primaryKeyword: "gmail attachment size limit",
    title: "Gmail attachment size limit: 25 MB per email",
    h1: "Gmail attachment size limit",
    metaDescription:
      "The Gmail attachment size limit is 25 MB for all attachments in one email on personal accounts. Larger files go as Drive links. Sourced and dated.",
    shortAnswer:
      "Gmail lets you attach up to 25 MB in one email on a personal account. That is the total of all attachments, and larger files are sent as Google Drive links instead.",
    limitIds: ["gmail"],
    tips: [
      "Compress a video to 18 MB. Email adds encoding overhead, so a file right at 25 MB can still be refused.",
      "Compress photos before attaching them. A few full-size phone photos can fill 25 MB.",
      "Split a large PDF into parts, or send them in separate emails.",
      "For bigger files, let Gmail send a Google Drive link instead of an attachment.",
    ],
    toolSlugs: ["compress-video-for-email", "compress-multiple-images", "split-pdf", "compress-image"],
    faqs: [
      {
        q: "What is the maximum attachment size in Gmail?",
        a: "25 MB for all attachments in one email on a personal Gmail account. Files above that are sent as Google Drive links.",
      },
      {
        q: "Is the Gmail limit per file or per email?",
        a: "Per email. The 25 MB is the total of every attachment in the message.",
      },
      {
        q: "How do I send a video bigger than 25 MB in Gmail?",
        a: "Compress it to about 18 MB with the email video tool, or send it as a Google Drive link.",
      },
      {
        q: "Why does Gmail say my 20 MB file is too big?",
        a: "Attachments grow by about a third when they are encoded for email, so keep the total well under 25 MB.",
      },
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "outlook-attachment-size-limit",
    platform: "Outlook",
    primaryKeyword: "outlook attachment size limit",
    title: "Outlook attachment size limit: 25 MB on Outlook.com",
    h1: "Outlook attachment size limit",
    metaDescription:
      "The Outlook.com attachment size limit is 25 MB. Larger files can be shared from OneDrive instead. Sourced from Microsoft's help page, with the date checked.",
    shortAnswer:
      "Outlook.com allows attachments up to 25 MB. For larger files, Microsoft points you to sharing them from OneDrive instead.",
    limitIds: ["outlook"],
    tips: [
      "Compress a video to 18 MB so it fits with room to spare.",
      "Compress photos and scans before you attach them.",
      "Split a long PDF into smaller parts.",
      "Share very large files from OneDrive and send the link.",
    ],
    toolSlugs: ["compress-video-for-email", "compress-image", "split-pdf", "compress-multiple-images"],
    faqs: [
      {
        q: "What is the attachment limit in Outlook?",
        a: "25 MB on Outlook.com. Another Microsoft page gives 20 MB for some internet email accounts, so 20 MB is the safer figure.",
      },
      {
        q: "How do I send a large file in Outlook?",
        a: "Upload it to OneDrive and share the link, or make the file smaller first with a compress tool.",
      },
      {
        q: "How do I make a video small enough for Outlook?",
        a: "Use the email video tool. Its 18 MB target fits under the Outlook limit.",
      },
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "yahoo-mail-attachment-size-limit",
    platform: "Yahoo Mail",
    primaryKeyword: "yahoo mail attachment size limit",
    title: "Yahoo Mail attachment size limit: 25 MB per email",
    h1: "Yahoo Mail attachment size limit",
    metaDescription:
      "The Yahoo Mail attachment size limit is 25 MB for all files in one message, sent or received. Sourced from Yahoo's help page, with the date checked.",
    shortAnswer:
      "Yahoo Mail allows 25 MB of attachments in one message. The limit is the total of every attached file, for mail you send and mail you receive.",
    limitIds: ["yahooMail"],
    tips: [
      "Compress a video to 18 MB before you attach it.",
      "Compress photos, or send them in several emails.",
      "Split a big PDF into parts.",
    ],
    toolSlugs: ["compress-video-for-email", "compress-multiple-images", "split-pdf", "compress-image"],
    faqs: [
      {
        q: "What is the Yahoo Mail attachment limit?",
        a: "25 MB for all attached files in one message, both incoming and outgoing.",
      },
      {
        q: "Can I send a 30 MB file on Yahoo Mail?",
        a: "Not as an attachment. Make it smaller first, or split it across more than one email.",
      },
      {
        q: "How do I shrink a video for Yahoo Mail?",
        a: "Pick it in the email video tool and keep the 18 MB target. The MP4 it makes fits in one message.",
      },
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "icloud-mail-size-limit",
    platform: "iCloud Mail",
    primaryKeyword: "icloud mail size limit",
    title: "iCloud Mail size limit: 20 MB, or 5 GB with Mail Drop",
    h1: "iCloud Mail size limit",
    metaDescription:
      "The iCloud Mail size limit is 20 MB per message. With Mail Drop turned on, attachments up to 5 GB are sent as a link. Sourced from Apple, with the date checked.",
    shortAnswer:
      "iCloud Mail allows messages up to 20 MB, attachments included. With Mail Drop turned on, attachments up to 5 GB are sent as a download link instead.",
    limitIds: ["icloudMail"],
    tips: [
      "Turn on Mail Drop for large attachments. It sends a link instead of the file.",
      "Compress a video to 18 MB so it travels as a normal attachment.",
      "Convert iPhone HEIC photos to JPG so every recipient can open them.",
    ],
    toolSlugs: ["compress-video-for-email", "heic-to-jpg", "compress-image", "mov-to-mp4"],
    faqs: [
      {
        q: "What is the iCloud Mail attachment limit?",
        a: "20 MB for the whole message, attachments included. Mail Drop raises that to 5 GB by sending a link.",
      },
      {
        q: "What is Mail Drop?",
        a: "An Apple feature that uploads large attachments to iCloud and sends the recipient a download link. It works for files up to 5 GB.",
      },
      {
        q: "How do I email an iPhone video without Mail Drop?",
        a: "Compress it to about 18 MB first. The email video tool makes an MP4 that fits.",
      },
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "instagram-video-size-limit",
    platform: "Instagram",
    primaryKeyword: "instagram video size limit",
    title: "Instagram video size limit: 300 MB Reels, 100 MB Stories",
    h1: "Instagram video size limit",
    metaDescription:
      "Meta's documentation gives 300 MB and 15 minutes for Reels and 100 MB and 60 seconds for Stories. Sourced from Meta, with the date checked.",
    shortAnswer:
      "Meta's documentation allows Reels up to 300 MB and 15 minutes, and Story videos up to 100 MB and 60 seconds. The Instagram app does not publish its own number.",
    limitIds: ["instagramReels", "instagramStories"],
    tips: [
      "Compress the video to 100 MB so it works for Stories and Reels.",
      "Trim Stories to 60 seconds or less.",
      "Convert iPhone MOV clips to MP4 if an upload fails.",
    ],
    toolSlugs: ["compress-video-for-instagram", "trim-video", "mov-to-mp4", "compress-video-to-size"],
    faqs: [
      {
        q: "What is the max video size for Instagram Reels?",
        a: "300 MB and up to 15 minutes, according to Meta's developer documentation.",
      },
      {
        q: "How long can an Instagram Story video be?",
        a: "Up to 60 seconds, and up to 100 MB, according to Meta's documentation.",
      },
      {
        q: "Why does Instagram not say its own limit?",
        a: "The Instagram app's help pages give no file size. The figures here come from Meta's developer documentation for publishing media.",
      },
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "telegram-file-size-limit",
    platform: "Telegram",
    primaryKeyword: "telegram file size limit",
    title: "Telegram file size limit: 2 GB, or 4 GB with Premium",
    h1: "Telegram file size limit",
    metaDescription:
      "The Telegram file size limit is 2 GB per file on a free account and 4 GB with Telegram Premium. Sourced from Telegram's FAQ, with the date checked.",
    shortAnswer:
      "Telegram lets you send files up to 2 GB each on a free account, and up to 4 GB each with Telegram Premium.",
    limitIds: ["telegram", "telegramPremium"],
    tips: [
      "Most videos fit already. Compress only if the file is over 2 GB or you want a faster send.",
      "Type a smaller target, such as 200 MB, so people on slow connections can download it.",
    ],
    toolSlugs: ["compress-video-for-telegram", "compress-video-to-size", "trim-video", "mov-to-mp4"],
    faqs: [
      {
        q: "What is the max file size on Telegram?",
        a: "2 GB per file on a free account, and 4 GB per file with Telegram Premium.",
      },
      {
        q: "How do I send a file bigger than 2 GB on Telegram?",
        a: "Subscribe to Telegram Premium for 4 GB, or compress the file below 2 GB first.",
      },
      {
        q: "Does Telegram compress videos?",
        a: "Telegram can send a video as a file to keep it as it is. Compressing it yourself makes the send and download faster.",
      },
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "slack-file-size-limit",
    platform: "Slack",
    primaryKeyword: "slack file size limit",
    title: "Slack file size limit: 1 GB per file",
    h1: "Slack file size limit",
    metaDescription:
      "The Slack file size limit is 1 GB per file for members and guests. Sourced from Slack's help page, with the date checked.",
    shortAnswer:
      "Members and guests can add files up to 1 GB to Slack. Smaller files upload faster and open sooner for your team.",
    limitIds: ["slack"],
    tips: [
      "Most files fit. Compress large screen recordings so teammates can play them sooner.",
      "Convert WebM screen recordings to MP4 so they preview in more places.",
    ],
    toolSlugs: ["compress-video-for-slack", "webm-to-mp4", "compress-video-to-size", "merge-pdf"],
    faqs: [
      {
        q: "What is the max file size on Slack?",
        a: "1 GB per file, for members and guests.",
      },
      {
        q: "Is the Slack limit different on the free plan?",
        a: "Slack's help page gives 1 GB for members and guests without naming a plan.",
      },
      {
        q: "How do I share a video larger than 1 GB on Slack?",
        a: "Compress it below 1 GB with the Slack video tool, or share a link from a cloud drive.",
      },
    ],
    updatedAt: "2026-12-02",
  },
  {
    slug: "x-video-size-limit",
    platform: "X",
    primaryKeyword: "x video size limit",
    title: "X video size limit: 8 GB in posts, 512 MB in DMs",
    h1: "X (Twitter) video size limit",
    metaDescription:
      "X allows videos up to 8 GB and 20 minutes in a post without Premium, and 512 MB and 2 minutes 20 seconds in a direct message. Sourced and dated.",
    shortAnswer:
      "X allows a video up to 8 GB and 20 minutes in a post on an account without Premium, and up to 16 GB and 125 minutes with Premium. Videos in direct messages are capped at 512 MB and 2 minutes 20 seconds.",
    limitIds: ["xPost", "xPostPremium", "xDm"],
    tips: [
      "For a direct message, compress the video under 512 MB and trim it to 2 minutes 20 seconds.",
      "For a post, a smaller file still uploads faster. Try a target of 512 MB.",
      "Convert iPhone MOV clips to MP4 if X refuses the file.",
    ],
    toolSlugs: ["compress-video-for-x", "trim-video", "mov-to-mp4", "compress-video-to-size"],
    faqs: [
      {
        q: "What is the max video size on Twitter (X)?",
        a: "8 GB and 20 minutes in a post on an account without Premium. X Premium raises it to 16 GB and 125 minutes.",
      },
      {
        q: "What is the video limit in X direct messages?",
        a: "512 MB and 2 minutes 20 seconds without Premium. X's documentation gives 1 GB and 10 minutes with Premium.",
      },
      {
        q: "Is the Twitter video limit still 512 MB?",
        a: "Not for posts. X's documentation now gives 8 GB for posts. 512 MB still applies to videos in direct messages.",
      },
      {
        q: "Where do these numbers come from?",
        a: "X's developer documentation for media uploads, which says the limits match the X app. X's help center blocks automated reading, so it could not be checked directly.",
      },
    ],
    updatedAt: "2026-12-02",
  },
];

export function getLimitPage(slug: string): LimitPage | undefined {
  return LIMIT_PAGES.find((page) => page.slug === slug);
}

export function limitsFor(page: LimitPage): (Limit & { id: LimitId })[] {
  return page.limitIds.map((id) => ({ id, ...(limits[id] as Limit) }));
}

// The limit page for a platform limit, for links from tool pages.
export function limitPageFor(id: LimitId): LimitPage | undefined {
  return LIMIT_PAGES.find((page) => page.limitIds.includes(id));
}
