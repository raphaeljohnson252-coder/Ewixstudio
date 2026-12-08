import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Gift,
  Mail,
  Maximize2,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import festiveCandlesBackdrop from '../assets/images/bg_festive_candles_obsidian_1795565475179.jpg';
import festiveGiftsBackdrop from '../assets/images/bg_festive_gifts_obsidian_1795565476100.jpg';
import festiveWinterShopBackdrop from '../assets/images/bg_festive_winter_shop_obsidian_1795565475059.jpg';
import { FaqItem, FaqList } from '../components/FaqList';
import { FestiveSnowfall } from '../components/FestiveSnowfall';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import {
  HeroEntrance,
  MagneticWrap,
  ParallaxText,
  RevealBlock,
  SplitHeadline,
  SpotlightCard,
  StaggerGrid,
  StaggerItem,
} from '../components/LuxuryMotion';
import { PageHeroBackdrop } from '../components/PageHeroBackdrop';
import { VideoLightbox } from '../components/VideoLightbox';
import {
  buildEmailUrl,
  getIndustryVideos,
  MORE_VIDEO_SAMPLES,
  PUBLISHED_AI_VIDEO_INDUSTRIES,
  SANTA_VIDEO_SAMPLES,
  SERVICE_TURNAROUNDS,
  VideoSample,
} from '../data/siteContent';
import { RouteLink } from '../router';

const FESTIVE_HERO_BACKDROPS = [
  festiveGiftsBackdrop,
  festiveCandlesBackdrop,
  festiveWinterShopBackdrop,
];

const INCLUDED = [
  'Script based on wording you supply and approve',
  'Captions on every video',
  'Vertical (Instagram, TikTok) and horizontal (website, YouTube) versions',
  'Branding matched to your business',
];

const QUESTIONS: FaqItem[] = [
  {
    question: 'How do I get a quote?',
    answer:
      'Message me for a quote—share your video idea and we will discuss your requirements.',
  },
  {
    question: 'Do we need to supply the script?',
    answer: 'You can, or our team can draft a script for your review and approval.',
  },
  {
    question: 'Can you avoid health claims?',
    answer: 'Yes. We follow the approved wording supplied by your clinic or compliance team.',
  },
];

export function AiVideosPage() {
  const [selectedVideo, setSelectedVideo] = useState<VideoSample | null>(null);
  const emailUrl = buildEmailUrl('videos');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative">
      <FestiveSnowfall />

      {/* Festive Christmas Hero */}
      <section className="relative overflow-hidden">
        <PageHeroBackdrop
          images={FESTIVE_HERO_BACKDROPS}
          intervalMs={6000}
        />
        {/* Subtle festive holiday glow & top garland accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#8B1E24] via-champagne to-[#1B4D3E]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(153,27,27,0.12),transparent_52%),radial-gradient(ellipse_at_bottom_left,rgba(20,83,45,0.10),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(185,28,28,0.18),transparent_52%),radial-gradient(ellipse_at_bottom_left,rgba(22,101,52,0.16),transparent_55%)]"
        />

        <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-18 sm:pb-20 lg:px-8">
          <HeroEntrance className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-[#991B1B] uppercase dark:text-champagne-light">
              <Snowflake className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Christmas Season</span>
              <span aria-hidden="true">&middot;</span>
              <span>New Personalised Santa Videos</span>
            </div>

            <SplitHeadline
              text="Christmas Santa greetings and short AI videos that stand out"
              className="font-display text-3xl font-bold tracking-tight text-ink text-balance sm:text-5xl sm:leading-[1.1] dark:text-[#F5F4F0]"
            />

            <ParallaxText>
              <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg dark:text-[#C8C6BE]">
                New personalised Santa Claus video messages for Christmas alongside 15 to 60 second explainers and seasonal promos for businesses.
              </p>
            </ParallaxText>

            <ParallaxText>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <MagneticWrap>
                  <button
                    type="button"
                    onClick={() => scrollToSection('christmas-santa-videos')}
                    className="luxury-shimmer-btn inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-champagne px-6 py-3 text-sm font-semibold text-obsidian whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-champagne-light active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
                  >
                    <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Watch Santa videos</span>
                  </button>
                </MagneticWrap>
                <RouteLink
                  to="/contact"
                  service="AI Videos"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#991B1B]/30 bg-white/90 px-6 py-3 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-champagne hover:text-champagne-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne dark:border-champagne/40 dark:bg-obsidian-surface/85 dark:text-[#F5F4F0] dark:hover:border-champagne-light dark:hover:text-champagne-light"
                >
                  Message me for a quote
                </RouteLink>
                <button
                  type="button"
                  onClick={() => scrollToSection('samples-by-industry')}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-ivory-border bg-white/80 px-5 py-3 text-sm font-medium text-ink-muted whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-champagne hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne dark:border-obsidian-border-strong dark:bg-obsidian-surface/75 dark:text-[#C8C6BE] dark:hover:border-champagne-light dark:hover:text-[#F5F4F0]"
                >
                  Samples by industry
                </button>
              </div>
            </ParallaxText>
          </HeroEntrance>
        </div>
      </section>

      {/* Top Featured Showcase: New Christmas Santa Videos */}
      <section
        id="christmas-santa-videos"
        className="relative scroll-mt-20 border-t border-[#991B1B]/20 bg-gradient-to-b from-[#FFFDF8] via-ivory to-ivory dark:border-champagne/25 dark:from-[#160E0F] dark:via-obsidian dark:to-obsidian"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/70 to-transparent"
        />
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <RevealBlock className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#991B1B] uppercase dark:text-champagne-light">
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>New &amp; Featured for Christmas</span>
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl dark:text-[#F5F4F0]">
                Personalised Santa Claus Videos
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base dark:text-[#C8C6BE]">
                Custom vertical Santa messages with a child&apos;s name, Nice List moment, and personal wish-list details—ready to share on WhatsApp, Instagram Reels, and TikTok.
              </p>
            </div>
            <RouteLink
              to="/contact"
              service="AI Videos"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#991B1B] underline decoration-[#991B1B]/35 underline-offset-4 transition-colors hover:text-ink dark:text-champagne-light dark:decoration-champagne/40 dark:hover:text-[#F5F4F0]"
            >
              <span>Order yours &middot; Message me for a quote</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </RouteLink>
          </RevealBlock>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SANTA_VIDEO_SAMPLES.map((sample, index) => (
              <StaggerItem key={sample.id}>
                <SpotlightCard className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#991B1B]/20 bg-white/95 p-4 transition-colors duration-200 hover:border-champagne/80 sm:p-5 dark:border-champagne/30 dark:bg-obsidian-surface/95 dark:hover:border-champagne/70">
                  <div className="relative z-10">
                    {/* Subtle festive top strip inside card */}
                    <div
                      aria-hidden="true"
                      className="mb-3.5 h-1 w-full rounded-full bg-gradient-to-r from-[#8B1E24] via-champagne to-[#1B4D3E]"
                    />

                    <div className="relative mx-auto aspect-[9/16] w-full overflow-hidden rounded-lg border border-ivory-border bg-black dark:border-obsidian-border">
                      <video
                        src={sample.videoSrc}
                        poster={sample.thumbnailSrc}
                        controls
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      >
                        <track
                          kind="captions"
                          src={sample.captionsSrc}
                          srcLang="en"
                          label="English captions"
                          default
                        />
                      </video>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-[#991B1B] dark:text-champagne-light">
                        <Snowflake className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {index === 0 ? 'New · Top Pick' : 'Christmas Special'} &middot;{' '}
                          <span className="font-mono-data">{sample.length}</span>
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedVideo(sample)}
                        aria-label={`Open ${sample.title} in full-screen player`}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-champagne-deep transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne dark:text-champagne-light dark:hover:text-[#F5F4F0]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Expand</span>
                      </button>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold text-ink dark:text-[#F5F4F0]">
                      {sample.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted dark:text-[#C8C6BE]">
                      {sample.whatItExplains}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 border-t border-ivory-border pt-4 dark:border-obsidian-border">
                    <MagneticWrap strength={0.14} className="w-full">
                      <RouteLink
                        to="/contact"
                        service="AI Videos"
                        className="luxury-shimmer-btn inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-champagne px-4 py-2 text-sm font-semibold text-obsidian whitespace-nowrap transition-all duration-150 hover:bg-champagne-light active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
                      >
                        <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Message me for a quote</span>
                      </RouteLink>
                    </MagneticWrap>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Festive seasonal turnaround banner */}
          <RevealBlock delay={0.08} className="mt-8">
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#1B4D3E]/25 bg-white/90 px-5 py-4 sm:flex-row sm:items-center sm:px-6 dark:border-champagne/30 dark:bg-obsidian-surface/90">
              <div className="flex items-start gap-3">
                <Snowflake
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#991B1B] dark:text-champagne-light"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-display text-sm font-semibold text-ink dark:text-[#F5F4F0]">
                    Christmas Season Personalisation
                  </p>
                  <p className="text-sm leading-relaxed text-ink-muted dark:text-[#C8C6BE]">
                    Send the name, wish-list note, or festive greeting you want Santa to say and we&apos;ll create a custom captioned video ready to share. Message me for a quote.
                  </p>
                </div>
              </div>
              <a
                href={emailUrl}
                className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-ivory-border bg-ivory px-4 py-2 text-xs font-semibold text-ink whitespace-nowrap transition-colors hover:border-champagne hover:text-champagne-deep dark:border-obsidian-border-strong dark:bg-obsidian dark:text-[#F5F4F0] dark:hover:border-champagne-light dark:hover:text-champagne-light"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Email your Christmas idea</span>
              </a>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Samples by industry */}
      <section
        id="samples-by-industry"
        className="scroll-mt-20 border-t border-ivory-border bg-white dark:border-obsidian-border dark:bg-obsidian-surface"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <RevealBlock className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink dark:text-[#F5F4F0]">
                Samples by industry
              </h2>
              <p className="text-sm text-ink-muted dark:text-[#96948C]">
                Choose an industry to watch the sample video and explore ideas for your business.
              </p>
            </div>
          </RevealBlock>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {PUBLISHED_AI_VIDEO_INDUSTRIES.map((industry) => {
              const industryVideos = getIndustryVideos(industry);
              const leadVideo = industryVideos[0];
              if (!leadVideo) return null;

              return (
                <StaggerItem key={industry.slug}>
                  <SpotlightCard className="flex h-full flex-col justify-between rounded-xl border border-ivory-border bg-ivory p-5 transition-colors duration-200 hover:border-champagne/65 sm:p-6 dark:border-obsidian-border dark:bg-obsidian dark:hover:border-champagne/55">
                    <div className="relative z-10">
                      <RouteLink
                        to={industry.path}
                        aria-label={`Watch sample for ${industry.industryName}`}
                        className="group/preview relative block aspect-video w-full overflow-hidden rounded-lg border border-ivory-border bg-black dark:border-obsidian-border"
                      >
                        <img
                          src={leadVideo.thumbnailSrc}
                          alt={`${industry.industryName} sample thumbnail — ${leadVideo.title}`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/preview:scale-[1.03]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                        />
                        <span className="font-mono-data absolute right-3 bottom-3 rounded-md border border-white/15 bg-black/80 px-2.5 py-1 text-xs font-medium text-[#F5F4F0]">
                          {leadVideo.length}
                        </span>
                      </RouteLink>

                      <h3 className="mt-5 font-display text-xl font-semibold text-ink dark:text-[#F5F4F0]">
                        {industry.industryName}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted dark:text-[#C8C6BE]">
                        {industry.description}
                      </p>
                    </div>

                    <div className="relative z-10 mt-6 border-t border-ivory-border pt-4 dark:border-obsidian-border">
                      <MagneticWrap strength={0.14} className="w-full">
                        <RouteLink
                          to={industry.path}
                          className="luxury-shimmer-btn inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-champagne px-4 py-2 text-sm font-semibold text-obsidian whitespace-nowrap transition-all duration-150 hover:bg-champagne-light active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
                        >
                          <span>
                            {industry.tileButtonLabel ?? 'Watch the sample'}
                          </span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </RouteLink>
                      </MagneticWrap>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* What's included & Quote */}
      <section className="border-t border-ivory-border bg-ivory dark:border-obsidian-border dark:bg-obsidian">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <RevealBlock>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink dark:text-[#F5F4F0]">
                  What&apos;s included
                </h2>
                <ul className="mt-6 space-y-4">
                  {INCLUDED.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-base text-ink-muted dark:text-[#C8C6BE]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-champagne-deep dark:text-champagne-light"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <SpotlightCard className="flex flex-col justify-between rounded-xl border border-ivory-border bg-white p-7 lg:col-span-5 dark:border-obsidian-border dark:bg-obsidian-surface">
                <div className="relative z-10 space-y-4">
                  <h3 className="font-display text-lg font-semibold text-ink dark:text-[#F5F4F0]">
                    Message me for a quote
                  </h3>
                  <p className="text-base leading-relaxed text-ink-muted dark:text-[#C8C6BE]">
                    Message me for a quote. Share your business or Christmas video idea and we&apos;ll discuss what you need.
                  </p>
                  <p className="text-sm font-medium text-ink dark:text-[#F5F4F0]">
                    Turnaround:{' '}
                    <span className="font-mono-data text-champagne-deep dark:text-champagne-light">
                      {SERVICE_TURNAROUNDS.videos}
                    </span>
                    .
                  </p>
                </div>
                <div className="relative z-10 mt-8">
                  <MagneticWrap>
                    <RouteLink
                      to="/contact"
                      service="AI Videos"
                      className="luxury-shimmer-btn inline-flex min-h-11 items-center justify-center rounded-lg bg-champagne px-6 py-3 text-sm font-semibold text-obsidian whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-champagne-light active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
                    >
                      Message me for a quote
                    </RouteLink>
                  </MagneticWrap>
                </div>
              </SpotlightCard>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* More samples (non-industry-specific showcase clips) */}
      {MORE_VIDEO_SAMPLES.length > 0 && (
        <section
          id="samples"
          className="scroll-mt-20 border-t border-ivory-border bg-white dark:border-obsidian-border dark:bg-obsidian-surface"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <RevealBlock className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold tracking-tight text-ink dark:text-[#F5F4F0]">
                  More samples
                </h2>
                <p className="text-sm text-ink-muted dark:text-[#96948C]">
                  Play any sample inline with captions or open it in the full-screen viewer.
                </p>
              </div>
            </RevealBlock>

            <StaggerGrid className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {MORE_VIDEO_SAMPLES.map((sample) => (
                <StaggerItem key={sample.id}>
                  <SpotlightCard className="flex h-full flex-col justify-between rounded-xl border border-ivory-border bg-ivory p-5 transition-colors duration-200 hover:border-champagne/65 sm:p-6 dark:border-obsidian-border dark:bg-obsidian dark:hover:border-champagne/55">
                    <div className="relative z-10">
                      <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-ivory-border bg-black dark:border-obsidian-border">
                        <video
                          src={sample.videoSrc}
                          poster={sample.thumbnailSrc}
                          controls
                          playsInline
                          preload="none"
                          className="h-full w-full object-cover"
                        >
                          <track
                            kind="captions"
                            src={sample.captionsSrc}
                            srcLang="en"
                            label="English captions"
                            default
                          />
                        </video>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3">
                        <p className="text-xs text-ink-muted dark:text-[#96948C]">
                          {sample.category} &middot;{' '}
                          <span className="font-mono-data">{sample.length}</span>
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelectedVideo(sample)}
                          aria-label={`Open ${sample.title} in full-screen player`}
                          className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-champagne-deep transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne dark:text-champagne-light dark:hover:text-[#F5F4F0]"
                        >
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Expand</span>
                        </button>
                      </div>

                      <h3 className="mt-1.5 font-display text-lg font-semibold text-ink dark:text-[#F5F4F0]">
                        {sample.title}
                      </h3>

                      <dl className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted dark:text-[#C8C6BE]">
                        <div>
                          <dt className="font-semibold text-ink dark:text-[#F5F4F0]">
                            What it explains:
                          </dt>
                          <dd>{sample.whatItExplains}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-ink dark:text-[#F5F4F0]">
                            Where it is used:
                          </dt>
                          <dd>{sample.whereUsed}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="relative z-10 mt-6 border-t border-ivory-border pt-4 dark:border-obsidian-border">
                      <MagneticWrap strength={0.14} className="w-full">
                        <a
                          href={emailUrl}
                          className="luxury-shimmer-btn inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-champagne px-4 py-2 text-sm font-semibold text-obsidian whitespace-nowrap transition-all duration-150 hover:bg-champagne-light active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Message me for a quote</span>
                        </a>
                      </MagneticWrap>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* AI Videos Client Reviews */}
      <GoogleReviewsSection serviceCategory="AI Videos" />

      {/* Questions & Cross-links */}
      <section className="border-t border-ivory-border bg-ivory dark:border-obsidian-border dark:bg-obsidian">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <RevealBlock className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink dark:text-[#F5F4F0]">
              Questions
            </h2>
            <div className="mt-8">
              <FaqList items={QUESTIONS} />
            </div>

            <div className="mt-10 space-y-3 text-base text-ink-muted dark:text-[#C8C6BE]">
              <p className="flex flex-wrap items-center gap-y-2">
                <span className="mr-2">Also see:</span>
                <RouteLink
                  to="/websites"
                  className="font-medium text-champagne-deep underline decoration-ivory-border underline-offset-4 transition-colors duration-150 hover:text-ink dark:text-champagne-light dark:decoration-obsidian-border-strong dark:hover:text-[#F5F4F0]"
                >
                  Websites
                </RouteLink>
                <span aria-hidden="true" className="mx-2 text-ink-muted dark:text-[#96948C]">
                  |
                </span>
                <RouteLink
                  to="/flyers-and-print"
                  className="font-medium text-champagne-deep underline decoration-ivory-border underline-offset-4 transition-colors duration-150 hover:text-ink dark:text-champagne-light dark:decoration-obsidian-border-strong dark:hover:text-[#F5F4F0]"
                >
                  Flyers &amp; Print
                </RouteLink>
                <span aria-hidden="true" className="mx-2 text-ink-muted dark:text-[#96948C]">
                  |
                </span>
                <RouteLink
                  to="/seo-geo-aeo"
                  className="font-medium text-champagne-deep underline decoration-ivory-border underline-offset-4 transition-colors duration-150 hover:text-ink dark:text-champagne-light dark:decoration-obsidian-border-strong dark:hover:text-[#F5F4F0]"
                >
                  Google SEO, GEO &amp; AEO
                </RouteLink>
                {PUBLISHED_AI_VIDEO_INDUSTRIES.map((industry) => (
                  <span key={industry.slug} className="inline-flex items-center">
                    <span aria-hidden="true" className="mx-2 text-ink-muted dark:text-[#96948C]">
                      |
                    </span>
                    <RouteLink
                      to={industry.path}
                      className="font-medium text-champagne-deep underline decoration-ivory-border underline-offset-4 transition-colors duration-150 hover:text-ink dark:text-champagne-light dark:decoration-obsidian-border-strong dark:hover:text-[#F5F4F0]"
                    >
                      {industry.industryName}
                    </RouteLink>
                  </span>
                ))}
              </p>
              <p className="font-medium text-ink dark:text-[#F5F4F0]">
                Need more than one? Ask about a website, flyers and video package.
              </p>
            </div>
          </RevealBlock>
        </div>
      </section>

      <VideoLightbox
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
}
