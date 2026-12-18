/**
 * Vertex Web Agency home page, built with Astryx components on the local
 * `vertex` theme. Copy lives in ./content; this file owns layout only.
 */
import type {ReactNode, SVGProps} from 'react';
import * as stylex from '@stylexjs/stylex';
import {
  colorVars,
  spacingVars,
  radiusVars,
  borderVars,
  durationVars,
  easeVars,
} from '@astryxdesign/core/theme/tokens.stylex';
import {AppShell} from '@astryxdesign/core/AppShell';
import {TopNav, TopNavHeading, TopNavItem} from '@astryxdesign/core/TopNav';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Grid} from '@astryxdesign/core/Grid';
import {Card} from '@astryxdesign/core/Card';
import {Button} from '@astryxdesign/core/Button';
import {Text, Heading} from '@astryxdesign/core/Text';
import {Icon} from '@astryxdesign/core/Icon';
import {Divider} from '@astryxdesign/core/Divider';
import {Token} from '@astryxdesign/core/Token';
import {Link} from '@astryxdesign/core/Link';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {Collapsible, CollapsibleGroup} from '@astryxdesign/core/Collapsible';
import {rtlStyles} from '@astryxdesign/core/utils';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  PhoneIcon,
} from '@heroicons/react/20/solid';
import {
  nav,
  phone,
  trustPoints,
  stats,
  growthSystem,
  problems,
  divisions,
  workflow,
  industries,
  demos,
  whyVertex,
  process,
  freeCheck,
  faqs,
  platforms,
} from './content';

const CONTENT_WIDTH = 1200;

function VertexMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M2 4h5.2L12 14.2 16.8 4H22L12 21z" />
    </svg>
  );
}

const fadeUp = stylex.keyframes({
  from: {opacity: 0, transform: 'translateY(16px)'},
  to: {opacity: 1, transform: 'translateY(0)'},
});

const marquee = stylex.keyframes({
  from: {transform: 'translateX(0)'},
  to: {transform: 'translateX(-50%)'},
});

const styles = stylex.create({
  centered: {
    marginInline: 'auto',
    width: '100%',
    paddingInline: spacingVars['--spacing-6'],
  },
  band: {
    paddingBlock: {
      default: spacingVars['--spacing-10'],
      '@media (min-width: 900px)': `calc(${spacingVars['--spacing-10']} * 2)`,
    },
  },
  bandRule: {
    borderBlockStartWidth: borderVars['--border-width'],
    borderBlockStartStyle: 'solid',
    borderBlockStartColor: colorVars['--color-border'],
  },
  hero: {
    position: 'relative',
    isolation: 'isolate',
    overflow: 'hidden',
    paddingBlock: {
      default: spacingVars['--spacing-10'],
      '@media (min-width: 900px)': `calc(${spacingVars['--spacing-10']} * 2.5)`,
    },
    backgroundImage: `radial-gradient(60% 55% at 50% 0%, color-mix(in oklab, ${colorVars['--color-accent']} 16%, transparent), transparent 70%)`,
    '::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: -1,
      backgroundImage: `linear-gradient(to right, ${colorVars['--color-border']} 1px, transparent 1px), linear-gradient(to bottom, ${colorVars['--color-border']} 1px, transparent 1px)`,
      backgroundSize: '72px 72px',
      maskImage: 'radial-gradient(70% 60% at 50% 20%, black, transparent 85%)',
    },
  },
  reveal: {
    animationName: fadeUp,
    animationDuration: '900ms',
    animationTimingFunction: easeVars['--ease-entrance'],
    animationFillMode: 'both',
    '@media (prefers-reduced-motion: reduce)': {animationName: 'none'},
  },
  eyebrow: {
    paddingBlock: spacingVars['--spacing-1'],
    paddingInline: spacingVars['--spacing-3'],
    borderRadius: radiusVars['--radius-full'],
    borderWidth: borderVars['--border-width'],
    borderStyle: 'solid',
    borderColor: colorVars['--color-border-emphasized'],
    backgroundColor: `color-mix(in oklab, ${colorVars['--color-background-card']} 70%, transparent)`,
    backdropFilter: 'blur(8px)',
  },
  italic: {fontStyle: 'italic'},
  wideOnly: {
    display: {default: 'none', '@media (min-width: 900px)': 'inline-flex'},
  },
  heroCopy: {maxWidth: 880},
  lede: {maxWidth: 620},
  dashboard: {
    width: '100%',
    maxWidth: 1040,
    marginInline: 'auto',
    borderWidth: borderVars['--border-width'],
    borderStyle: 'solid',
    borderColor: colorVars['--color-border-emphasized'],
    boxShadow: `0 40px 120px -40px color-mix(in oklab, ${colorVars['--color-accent']} 30%, transparent)`,
  },
  metricValue: {
    fontFamily: 'var(--font-family-heading)',
    fontSize: 'var(--text-display-3-size)',
    lineHeight: 1,
  },
  chart: {height: 120, alignItems: 'flex-end'},
  bar: (height: number) => ({
    flexGrow: 1,
    height: `${height}%`,
    borderRadius: radiusVars['--radius-inner'],
    backgroundColor: colorVars['--color-background-muted'],
  }),
  barHot: {backgroundColor: colorVars['--color-accent']},
  statValue: {
    fontFamily: 'var(--font-family-heading)',
    fontSize: 'var(--text-display-2-size)',
    lineHeight: 1,
    color: colorVars['--color-text-primary'],
  },
  index: {
    fontFamily: 'var(--font-family-heading)',
    fontStyle: 'italic',
    color: colorVars['--color-text-accent'],
  },
  serviceCard: {
    height: '100%',
    transitionProperty: 'border-color, transform',
    transitionDuration: durationVars['--duration-medium'],
    transitionTimingFunction: easeVars['--ease-move'],
    borderWidth: borderVars['--border-width'],
    borderStyle: 'solid',
    borderColor: {
      default: colorVars['--color-border'],
      ':hover': {
        default: null,
        '@media (hover: hover)': colorVars['--color-border-emphasized'],
      },
    },
    transform: {
      default: null,
      ':hover': {default: null, '@media (hover: hover)': 'translateY(-4px)'},
    },
  },
  ctaCard: {
    height: '100%',
    backgroundColor: colorVars['--color-accent'],
    color: colorVars['--color-on-accent'],
  },
  onAccent: {color: colorVars['--color-on-accent']},
  step: {
    paddingBlockStart: spacingVars['--spacing-4'],
    borderBlockStartWidth: borderVars['--border-width'],
    borderBlockStartStyle: 'solid',
    borderBlockStartColor: colorVars['--color-border-emphasized'],
  },
  stepActive: {borderBlockStartColor: colorVars['--color-accent']},
  pipeline: {
    paddingBlock: spacingVars['--spacing-4'],
    paddingInline: spacingVars['--spacing-4'],
    borderRadius: radiusVars['--radius-container'],
    borderWidth: borderVars['--border-width'],
    borderStyle: 'solid',
    borderColor: colorVars['--color-border'],
    backgroundColor: colorVars['--color-background-surface'],
  },
  demoArt: (hue: number) => ({
    aspectRatio: '4 / 3',
    borderRadius: radiusVars['--radius-element'],
    backgroundImage: `linear-gradient(135deg, oklch(0.32 0.06 ${hue}), oklch(0.18 0.03 ${hue}))`,
    justifyContent: 'flex-end',
  }),
  demoChrome: {
    height: 8,
    width: '40%',
    borderRadius: radiusVars['--radius-full'],
    backgroundColor: `color-mix(in oklab, ${colorVars['--color-text-primary']} 30%, transparent)`,
  },
  demoChromeShort: {width: '24%'},
  offer: {
    borderRadius: radiusVars['--radius-page'],
    padding: {
      default: spacingVars['--spacing-6'],
      '@media (min-width: 900px)': spacingVars['--spacing-10'],
    },
    backgroundImage: `radial-gradient(80% 120% at 100% 0%, color-mix(in oklab, ${colorVars['--color-accent']} 22%, transparent), transparent 60%)`,
    backgroundColor: colorVars['--color-background-card'],
    borderWidth: borderVars['--border-width'],
    borderStyle: 'solid',
    borderColor: colorVars['--color-border-emphasized'],
  },
  checkDot: {
    flexShrink: 0,
    width: 24,
    height: 24,
    borderRadius: radiusVars['--radius-full'],
    backgroundColor: colorVars['--color-accent'],
    color: colorVars['--color-on-accent'],
  },
  marqueeMask: {
    overflow: 'hidden',
    maskImage:
      'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
  },
  marqueeTrack: {
    width: 'max-content',
    animationName: marquee,
    animationDuration: '40s',
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
    '@media (prefers-reduced-motion: reduce)': {animationName: 'none'},
  },
  platform: {
    fontFamily: 'var(--font-family-heading)',
    fontSize: 'var(--text-display-3-size)',
    color: colorVars['--color-text-secondary'],
    whiteSpace: 'nowrap',
  },
  faqColumn: {maxWidth: 760},
  closing: {
    textAlign: 'center',
    backgroundImage: `radial-gradient(50% 80% at 50% 100%, color-mix(in oklab, ${colorVars['--color-accent']} 18%, transparent), transparent 70%)`,
  },
  footer: {
    borderBlockStartWidth: borderVars['--border-width'],
    borderBlockStartStyle: 'solid',
    borderBlockStartColor: colorVars['--color-border'],
    paddingBlock: spacingVars['--spacing-8'],
  },
  wordmark: {
    fontFamily: 'var(--font-family-heading)',
    fontSize: '1.625rem',
    letterSpacing: '-0.01em',
  },
});

const arrow = (
  <Icon
    icon={ArrowRightIcon}
    size="sm"
    color="inherit"
    xstyle={rtlStyles.mirror}
  />
);

function Container({children}: {children: ReactNode}) {
  return (
    <VStack maxWidth={CONTENT_WIDTH} xstyle={styles.centered}>
      {children}
    </VStack>
  );
}

function Band({
  id,
  children,
  hasRule = true,
  xstyle,
}: {
  id?: string;
  children: ReactNode;
  hasRule?: boolean;
  xstyle?: stylex.StyleXStyles;
}) {
  return (
    <VStack
      as="section"
      id={id}
      xstyle={[styles.band, hasRule && styles.bandRule, xstyle]}>
      <Container>{children}</Container>
    </VStack>
  );
}

function SectionIntro({
  eyebrow,
  title,
  body,
  isCentered = false,
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  isCentered?: boolean;
}) {
  const justify = isCentered ? 'center' : 'start';
  return (
    <VStack
      gap={3}
      hAlign={isCentered ? 'center' : 'start'}
      xstyle={styles.lede}>
      <Text type="label" color="accent" justify={justify}>
        {eyebrow}
      </Text>
      <Heading level={2} type="display-2" justify={justify} textWrap="balance">
        {title}
      </Heading>
      {body && (
        <Text size="lg" color="secondary" justify={justify} textWrap="pretty">
          {body}
        </Text>
      )}
    </VStack>
  );
}

function Brand() {
  return (
    <TopNavHeading
      logo={<Icon icon={VertexMark} size="lg" color="accent" />}
      heading="Vertex"
      headingHref="#top"
    />
  );
}

function Header() {
  return (
    <TopNav
      heading={<Brand />}
      centerContent={
        <HStack gap={1}>
          {nav.map(item => (
            <TopNavItem key={item.href} label={item.label} href={item.href} />
          ))}
        </HStack>
      }
      endContent={
        <HStack gap={2} vAlign="center">
          <Button
            label={phone.label}
            variant="ghost"
            href={phone.href}
            icon={<Icon icon={PhoneIcon} size="sm" />}
            xstyle={styles.wideOnly}
          />
          <Button
            label="Free consultation"
            variant="primary"
            href="#free-check"
          />
        </HStack>
      }
    />
  );
}

function Hero() {
  const bars = [32, 40, 36, 52, 48, 60, 58, 72, 70, 84, 90, 100];
  return (
    <VStack as="section" id="top" xstyle={styles.hero}>
      <Container>
        <VStack gap={10} hAlign="center">
          <VStack
            gap={6}
            hAlign="center"
            xstyle={[styles.heroCopy, styles.reveal]}>
            <HStack gap={2} vAlign="center" xstyle={styles.eyebrow}>
              <StatusDot variant="success" label="Taking new clients" />
              <Text type="supporting" color="secondary">
                SEO · Web · AI automation for US businesses
              </Text>
            </HStack>
            <Heading
              level={1}
              type="display-1"
              justify="center"
              textWrap="balance">
              Turn searches into{' '}
              <Text type="inherit" color="accent" xstyle={styles.italic}>
                booked customers
              </Text>
            </Heading>
            <Text
              size="lg"
              color="secondary"
              justify="center"
              textWrap="balance"
              xstyle={styles.lede}>
              Websites, SEO and AI automation from one accountable team. We help
              you get found, convert visitors and follow up with every lead,
              automatically.
            </Text>
            <HStack gap={3} wrap="wrap" hAlign="center">
              <Button
                label="Get a free consultation"
                variant="primary"
                size="lg"
                href="#free-check"
                endContent={arrow}
              />
              <Button
                label="Explore our services"
                variant="secondary"
                size="lg"
                href="#services"
              />
            </HStack>
            <HStack gap={5} wrap="wrap" hAlign="center">
              {trustPoints.map(point => (
                <HStack key={point} gap={1.5} vAlign="center">
                  <Icon icon={CheckIcon} size="sm" color="accent" />
                  <Text type="supporting" color="secondary">
                    {point}
                  </Text>
                </HStack>
              ))}
            </HStack>
          </VStack>

          <Card
            padding={6}
            elevation="high"
            xstyle={[styles.dashboard, styles.reveal]}>
            <VStack gap={6}>
              <Grid columns={{minWidth: 260, max: 3}} gap={6}>
                <VStack gap={2}>
                  <Text type="supporting" color="secondary">
                    SEO growth
                  </Text>
                  <Text type="inherit" xstyle={styles.metricValue}>
                    +184%
                  </Text>
                  <Text type="supporting" color="secondary">
                    Organic visits, 6 months
                  </Text>
                </VStack>
                <VStack gap={2}>
                  <Text type="supporting" color="secondary">
                    AI automation
                  </Text>
                  <Text type="inherit" xstyle={styles.metricValue}>
                    &lt; 60s
                  </Text>
                  <Text type="supporting" color="secondary">
                    First reply to every inquiry
                  </Text>
                </VStack>
                <VStack gap={2}>
                  <Text type="supporting" color="secondary">
                    New bookings
                  </Text>
                  <Text type="inherit" xstyle={styles.metricValue}>
                    46
                  </Text>
                  <Text type="supporting" color="secondary">
                    This month, from search
                  </Text>
                </VStack>
              </Grid>
              <Divider />
              <HStack gap={1.5} xstyle={styles.chart} aria-hidden>
                {bars.map((h, i) => (
                  <VStack
                    key={i}
                    xstyle={[
                      styles.bar(h),
                      i >= bars.length - 3 && styles.barHot,
                    ]}
                  />
                ))}
              </HStack>
              <Text type="supporting" color="secondary">
                Illustrative dashboard. Figures show the kind of reporting you
                get, not a client result.
              </Text>
            </VStack>
          </Card>
        </VStack>
      </Container>
    </VStack>
  );
}

function Stats() {
  return (
    <Band hasRule>
      <Grid columns={{minWidth: 140, max: 4}} gap={6}>
        {stats.map(s => (
          <VStack key={s.label} gap={2}>
            <Text type="inherit" xstyle={styles.statValue}>
              {s.value}
            </Text>
            <Text color="secondary">{s.label}</Text>
          </VStack>
        ))}
      </Grid>
    </Band>
  );
}

function GrowthSystem() {
  return (
    <Band id="system">
      <VStack gap={10}>
        <SectionIntro
          eyebrow="The growth system"
          title={
            <>
              Four stages. One team.{' '}
              <Text type="inherit" color="secondary" xstyle={styles.italic}>
                No gaps.
              </Text>
            </>
          }
          body="Most agencies own one piece. We connect search, site, capture and follow-up, so every lead has a path to a booking."
        />
        <Grid columns={{minWidth: 220, max: 4}} gap={6}>
          {growthSystem.map((step, i) => (
            <VStack
              key={step.title}
              gap={3}
              xstyle={[styles.step, i === 0 && styles.stepActive]}>
              <Text type="inherit" xstyle={styles.index}>
                0{i + 1}
              </Text>
              <Heading level={3}>{step.title}</Heading>
              <Text color="secondary">{step.body}</Text>
            </VStack>
          ))}
        </Grid>
        <Grid columns={{minWidth: 260, max: 3}} gap={4}>
          {problems.map(p => (
            <Card key={p.title} variant="muted" padding={5}>
              <VStack gap={2}>
                <Text weight="semibold">{p.title}</Text>
                <Text color="secondary">{p.body}</Text>
              </VStack>
            </Card>
          ))}
        </Grid>
      </VStack>
    </Band>
  );
}

function Services() {
  return (
    <Band id="services">
      <VStack gap={10}>
        <SectionIntro
          eyebrow="Seven connected divisions"
          title="Everything growth needs, under one roof"
          body="Pick one service or run the whole system. Each division shares the same data, reporting and team."
        />
        <Grid columns={{minWidth: 260, max: 4}} gap={4}>
          {divisions.map(d => (
            <Card key={d.title} padding={6} xstyle={styles.serviceCard}>
              <VStack gap={4}>
                <Text type="inherit" xstyle={styles.index}>
                  {d.index}
                </Text>
                <VStack gap={2}>
                  <Heading level={3}>{d.title}</Heading>
                  <Text color="secondary">{d.body}</Text>
                </VStack>
                <HStack gap={1.5} wrap="wrap">
                  {d.items.map(item => (
                    <Token key={item} label={item} size="sm" />
                  ))}
                </HStack>
              </VStack>
            </Card>
          ))}
          <Card padding={6} xstyle={styles.ctaCard}>
            <VStack gap={4} vAlign="between" height="100%">
              <Heading level={3} color="inherit">
                Not sure where to start?
              </Heading>
              <VStack gap={4}>
                <Text color="inherit">
                  Tell us your goal. We will recommend the smallest plan that
                  gets you there.
                </Text>
                <Link href="#free-check" xstyle={styles.onAccent}>
                  Book a free review →
                </Link>
              </VStack>
            </VStack>
          </Card>
        </Grid>
      </VStack>
    </Band>
  );
}

function Workflow() {
  return (
    <Band id="automation">
      <Grid columns={{minWidth: 340, max: 2}} gap={10} align="center">
        <SectionIntro
          eyebrow="AI lead workflow"
          title="Every inquiry answered in minutes, not days"
          body="Forms, calls and chats flow into your CRM, get qualified by AI and land on your calendar, while your team gets notified."
        />
        <VStack gap={2} xstyle={styles.pipeline}>
          {workflow.map((w, i) => (
            <VStack key={w.title} gap={2}>
              <HStack gap={4} vAlign="center" justify="between">
                <HStack gap={3} vAlign="center">
                  <Text type="inherit" xstyle={styles.index}>
                    {String(i + 1).padStart(2, '0')}
                  </Text>
                  <Text weight="semibold">{w.title}</Text>
                </HStack>
                <Text type="supporting" color="secondary">
                  {w.body}
                </Text>
              </HStack>
              {i < workflow.length - 1 && <Divider />}
            </VStack>
          ))}
        </VStack>
      </Grid>
    </Band>
  );
}

function Industries() {
  const hues = [130, 95, 60, 160, 40, 200];
  return (
    <Band id="industries">
      <VStack gap={10}>
        <Grid columns={{minWidth: 340, max: 2}} gap={10} align="end">
          <SectionIntro
            eyebrow="Industries"
            title="Built for local and service businesses"
            body="29 industry solutions, each with pages, offers and automations shaped by how that market buys."
          />
          <HStack gap={2} wrap="wrap">
            {industries.map(name => (
              <Token key={name} label={name} />
            ))}
          </HStack>
        </Grid>
        <VStack id="demos" gap={4}>
          <HStack justify="between" vAlign="center" wrap="wrap" gap={3}>
            <Heading level={3}>Live demo projects</Heading>
            <Text type="supporting" color="secondary">
              Fictional concepts that show our craft
            </Text>
          </HStack>
          <Grid columns={{minWidth: 300, max: 3}} gap={4}>
            {demos.map((demo, i) => (
              <Card key={demo.name} padding={3} xstyle={styles.serviceCard}>
                <VStack gap={3}>
                  <VStack
                    gap={1.5}
                    padding={4}
                    xstyle={styles.demoArt(hues[i] ?? 120)}>
                    <VStack xstyle={styles.demoChrome} />
                    <VStack
                      xstyle={[styles.demoChrome, styles.demoChromeShort]}
                    />
                  </VStack>
                  <HStack justify="between" vAlign="center" paddingInline={1}>
                    <VStack gap={0.5}>
                      <Text weight="semibold">{demo.name}</Text>
                      <Text type="supporting" color="secondary">
                        {demo.kind}
                      </Text>
                    </VStack>
                    <Icon icon={ArrowUpRightIcon} size="sm" color="secondary" />
                  </HStack>
                </VStack>
              </Card>
            ))}
          </Grid>
        </VStack>
      </VStack>
    </Band>
  );
}

function WhyAndProcess() {
  return (
    <Band id="process">
      <VStack gap={10}>
        <Grid columns={{minWidth: 340, max: 2}} gap={10}>
          <SectionIntro
            eyebrow="Why Vertex"
            title={
              <>
                An agency that{' '}
                <Text type="inherit" color="accent" xstyle={styles.italic}>
                  answers for results
                </Text>
              </>
            }
          />
          <Grid columns={{minWidth: 220, max: 2}} gap={6}>
            {whyVertex.map(w => (
              <VStack key={w.title} gap={2}>
                <Text weight="semibold">{w.title}</Text>
                <Text color="secondary">{w.body}</Text>
              </VStack>
            ))}
          </Grid>
        </Grid>
        <Grid columns={{minWidth: 180, max: 5}} gap={4}>
          {process.map((p, i) => (
            <VStack
              key={p.title}
              gap={2}
              xstyle={[styles.step, i === 0 && styles.stepActive]}>
              <Text type="inherit" xstyle={styles.index}>
                Step {i + 1}
              </Text>
              <Text weight="semibold">{p.title}</Text>
              <Text type="supporting" color="secondary">
                {p.body}
              </Text>
            </VStack>
          ))}
        </Grid>
      </VStack>
    </Band>
  );
}

function FreeCheck() {
  return (
    <Band id="free-check">
      <Grid
        columns={{minWidth: 340, max: 2}}
        gap={10}
        align="center"
        xstyle={styles.offer}>
        <VStack gap={5}>
          <Text type="label" color="accent">
            Free growth check
          </Text>
          <Heading level={2} type="display-2" textWrap="balance">
            See where customers slip away
          </Heading>
          <Text size="lg" color="secondary">
            We review your website, SEO and AI visibility and send a short,
            plain-English report. No cost, no obligation.
          </Text>
          <HStack gap={3} wrap="wrap">
            <Button
              label="Request my free review"
              variant="primary"
              size="lg"
              href="#contact"
              endContent={arrow}
            />
            <Button
              label="Call us"
              variant="ghost"
              size="lg"
              href={phone.href}
              icon={<Icon icon={PhoneIcon} size="sm" />}
            />
          </HStack>
        </VStack>
        <VStack gap={4} as="ul">
          {freeCheck.map(item => (
            <HStack key={item} gap={3} vAlign="center" as="li">
              <HStack hAlign="center" vAlign="center" xstyle={styles.checkDot}>
                <Icon icon={CheckIcon} size="xsm" color="inherit" />
              </HStack>
              <Text>{item}</Text>
            </HStack>
          ))}
        </VStack>
      </Grid>
    </Band>
  );
}

function Platforms() {
  const loop = [...platforms, ...platforms];
  return (
    <Band hasRule>
      <VStack gap={6}>
        <Text type="label" color="secondary" justify="center">
          Platforms we build on and connect
        </Text>
        <VStack xstyle={styles.marqueeMask}>
          <HStack gap={10} xstyle={styles.marqueeTrack}>
            {loop.map((name, i) => (
              <Text
                key={`${name}-${i}`}
                type="inherit"
                xstyle={styles.platform}
                aria-hidden={i >= platforms.length}>
                {name}
              </Text>
            ))}
          </HStack>
        </VStack>
      </VStack>
    </Band>
  );
}

function Faq() {
  return (
    <Band id="faq">
      <Grid columns={{minWidth: 340, max: 2}} gap={10}>
        <SectionIntro
          eyebrow="FAQ"
          title="Questions, answered"
          body="Can't find what you need? Call us and talk to a person."
        />
        <VStack xstyle={styles.faqColumn}>
          <CollapsibleGroup type="single" hasDividers defaultValue={faqs[0]?.q}>
            {faqs.map(f => (
              <Collapsible
                key={f.q}
                value={f.q}
                trigger={
                  <Text type="body" weight="semibold">
                    {f.q}
                  </Text>
                }>
                <Text color="secondary">{f.a}</Text>
              </Collapsible>
            ))}
          </CollapsibleGroup>
        </VStack>
      </Grid>
    </Band>
  );
}

function Closing() {
  return (
    <Band id="contact" xstyle={styles.closing}>
      <VStack gap={6} hAlign="center">
        <Heading level={2} type="display-1" justify="center" textWrap="balance">
          Ready for a site that{' '}
          <Text type="inherit" color="accent" xstyle={styles.italic}>
            sells
          </Text>
          ?
        </Heading>
        <Text size="lg" color="secondary" justify="center" xstyle={styles.lede}>
          Tell us where customers are slipping away. You get a written plan and
          quote before any work begins.
        </Text>
        <HStack gap={3} wrap="wrap" hAlign="center">
          <Button
            label="Get a free consultation"
            variant="primary"
            size="lg"
            href="#free-check"
            endContent={arrow}
          />
          <Button
            label={phone.label}
            variant="secondary"
            size="lg"
            href={phone.href}
            icon={<Icon icon={PhoneIcon} size="sm" />}
          />
        </HStack>
      </VStack>
    </Band>
  );
}

function Footer() {
  return (
    <VStack as="footer" xstyle={styles.footer}>
      <Container>
        <HStack justify="between" vAlign="center" wrap="wrap" gap={4}>
          <HStack gap={4} vAlign="center" wrap="wrap">
            <Text type="inherit" xstyle={styles.wordmark}>
              Vertex
            </Text>
            <Text type="supporting" color="secondary">
              © 2026 Vertex Web Agency. All rights reserved.
            </Text>
          </HStack>
          <HStack gap={5} wrap="wrap">
            {nav.map(item => (
              <Link key={item.href} href={item.href} color="secondary">
                {item.label}
              </Link>
            ))}
            <Link href="/privacy-policy" color="secondary">
              Privacy
            </Link>
            <Link href="/terms-of-use" color="secondary">
              Terms
            </Link>
          </HStack>
        </HStack>
      </Container>
    </VStack>
  );
}

export default function App() {
  return (
    <AppShell topNav={<Header />} height="auto" variant="surface">
      <Hero />
      <Stats />
      <GrowthSystem />
      <Services />
      <Workflow />
      <Industries />
      <WhyAndProcess />
      <FreeCheck />
      <Platforms />
      <Faq />
      <Closing />
      <Footer />
    </AppShell>
  );
}
