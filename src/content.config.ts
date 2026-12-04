import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 전공 프로젝트: src/content/projects/*.md
 * 파일 이름이 주소가 됩니다. (예: smart-farm.md → /projects/smart-farm)
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    period: z.object({
      start: z.coerce.date(),
      end: z.coerce.date().optional(), // 비워두면 "진행 중"
    }),
    tags: z.array(z.string()).default([]),      // 분야: 네트워크, 임베디드, 신호처리 ...
    stack: z.array(z.string()).default([]),     // 사용 기술: Python, STM32 ...
    role: z.string().optional(),                // 맡은 역할
    team: z.string().optional(),                // 예: "4인 팀", "개인"
    cover: z.string().optional(),               // public/ 기준 경로 (예: /images/projects/x.jpg)
    github: z.string().optional(),
    demo: z.string().optional(),
    report: z.string().optional(),              // 보고서 PDF (예: /files/report.pdf)
    featured: z.boolean().default(false),       // true면 홈에 노출
    draft: z.boolean().default(false),          // true면 사이트에 안 보임
  }),
});

/**
 * 클라리넷 연주: src/content/music/*.md
 */
const music = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/music' }),
  schema: z.object({
    title: z.string(),                          // 곡명
    composer: z.string(),                       // 작곡가
    date: z.coerce.date(),                      // 연주 날짜 (YYYY-MM-DD)
    concert: z.string().optional(),             // 공연 이름 (예: "OPUS 23rd Annual Concert")
    venue: z.string().optional(),               // 장소
    conductor: z.string().optional(),           // 지휘자
    order: z.number().default(0),               // 같은 날 연주의 프로그램 순서 (작을수록 먼저)
    ensemble: z.enum(['솔로', '실내악', '오케스트라', '밴드', '기타']).default('솔로'),
    role: z.string().optional(),                // 예: "1st Clarinet"
    youtubeId: z.string().optional(),           // youtube.com/watch?v=【이 부분】
    audio: z.string().optional(),               // public/ 기준 mp3 경로 (예: /audio/x.mp3)
    cover: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, music };
