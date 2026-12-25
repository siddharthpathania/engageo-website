'use client';

import { motion } from 'framer-motion';
import {
  BadgeCheck,
  CalendarCheck,
  Check,
  CheckCheck,
  FileText,
  FlaskConical,
  Lock,
  MapPin,
  MessageCircle,
  Navigation,
  Pill,
  Scan,
  Search,
  Star,
  Stethoscope,
  UserPlus,
} from 'lucide-react';
import type { ModuleSlug } from '@/lib/modules';
import { cn } from '@/lib/utils';
import {
  Count,
  EASE,
  IconBox,
  Initials,
  Layer,
  Lines,
  Meter,
  Panel,
  Reveal,
  Tag,
  Waveform,
} from './kit';

/**
 * One short product film per module: a plain sentence and the matching screen
 * for each scene. `s` is the current scene index.
 */
export type Story = {
  captions: readonly string[];
  Art: (scene: { s: number }) => JSX.Element;
};

/* ─── AI receptionist: two people on one live call ─────────────── */

function Caller({
  initials,
  name,
  role,
  speaking,
  live,
  brand = false,
}: {
  initials: string;
  name: string;
  role: string;
  speaking: boolean;
  live: boolean;
  brand?: boolean;
}): JSX.Element {
  return (
    <div
      className={cn(
        'flex flex-1 flex-col items-center rounded-2xl border bg-white px-2 pb-3 pt-5 transition-[border-color,box-shadow,opacity] duration-700',
        speaking
          ? 'border-primary-400 shadow-[0_12px_28px_-14px_rgba(61,90,254,0.5)]'
          : 'border-neutral-200',
        !live && 'opacity-55',
      )}
    >
      <span className="relative flex h-14 w-14 items-center justify-center">
        {speaking ? (
          <motion.span
            className="absolute inset-0 rounded-full bg-primary-500"
            animate={{ scale: [1, 1.5], opacity: [0.28, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
          />
        ) : null}
        <span
          className={cn(
            'relative flex h-14 w-14 items-center justify-center rounded-full text-[17px] font-semibold',
            brand ? 'bg-primary-500 text-white' : 'bg-obsidian text-white',
          )}
        >
          {initials}
        </span>
      </span>
      <span className="mt-3 text-[15px] font-semibold leading-5 text-obsidian">{name}</span>
      <span className="text-[12px] leading-4 text-subtle">{role}</span>
      <span className="mt-1">
        <Waveform on={speaking} tone={brand ? 'bg-primary-500' : 'bg-obsidian'} />
      </span>
    </div>
  );
}

const receptionist: Story = {
  captions: [
    'It’s 9 PM. The clinic is closed, and Meera calls.',
    'Ritu, our AI receptionist, picks up.',
    'Meera asks for an appointment, in Hindi.',
    'Ritu checks the calendar and offers a slot.',
    'Booked on the same call. No staff needed.',
  ],
  Art: ({ s }) => (
    <Layer on className="flex-col gap-3">
      <div className="flex w-full max-w-[390px] items-center justify-between px-1">
        <span className="text-[13px] font-semibold text-obsidian">Incoming call, 9:04 PM</span>
        <Tag tone={s === 0 ? 'amber' : s === 4 ? 'green' : 'blue'}>
          {s === 0 ? 'Ringing' : s === 4 ? 'Booked' : 'On call'}
        </Tag>
      </div>
      <div className="flex w-full max-w-[390px] gap-3">
        <Caller initials="MT" name="Meera" role="Patient" live speaking={s === 0 || s === 2} />
        <Caller
          initials="R"
          name="Ritu"
          role="AI receptionist"
          brand
          live={s > 0}
          speaking={s === 1 || s === 3}
        />
      </div>
      <div className="relative h-12 w-full max-w-[390px]">
        <Reveal on={s === 3} className="absolute inset-0 grid grid-cols-3 gap-2">
          {['5:00 PM', '5:30 PM', '6:00 PM'].map((t, i) => (
            <span
              key={t}
              className={cn(
                'flex items-center justify-center rounded-xl border text-[14px] font-semibold tabular-nums',
                i === 1
                  ? 'border-primary-500 bg-primary-500 text-white'
                  : 'border-neutral-200 bg-white text-neutral-400 line-through',
              )}
            >
              {t}
            </span>
          ))}
        </Reveal>
        <Reveal
          on={s === 4}
          className="absolute inset-0 flex items-center gap-3 rounded-xl bg-emerald-700 px-4 text-white"
        >
          <CalendarCheck size={18} />
          <span className="text-[14px] font-semibold">Tomorrow, 5:30 PM</span>
          <span className="ml-auto text-[13px] text-white/85">Dr. Sharma</span>
        </Reveal>
      </div>
    </Layer>
  ),
};

/* ─── Smart queue: live map, live line ─────────────────────────── */

const ROUTE = [
  [125, 190],
  [125, 155],
  [210, 155],
  [210, 122],
  [300, 122],
  [300, 102],
  [355, 102],
] as const;
const ROUTE_D = `M${ROUTE.map((p) => p.join(' ')).join(' L')}`;
const ROUTE_TIMES = [0, 0.11, 0.377, 0.481, 0.764, 0.827, 1];
const QUEUE = [
  { ahead: 4, mins: 60 },
  { ahead: 3, mins: 48 },
  { ahead: 3, mins: 45 },
  { ahead: 1, mins: 5 },
  { ahead: 0, mins: 0 },
] as const;

const queue: Story = {
  captions: [
    'Meera gets token 14 and waits at home.',
    'Engageo checks her travel time: 40 minutes.',
    'Her turn is 45 minutes away, so it says: leave now.',
    'She travels while the last patients finish.',
    'She arrives, Ritu calls her, and she walks in.',
  ],
  Art: ({ s }) => {
    const q = QUEUE[s]!;
    const travelling = s === 3;
    return (
      <>
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{ scale: s < 1 ? 1.05 : 1, opacity: s < 1 ? 0.55 : 1 }}
          transition={{ duration: 2, ease: EASE }}
        >
          <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
            <rect width="480" height="300" fill="#EFEBE4" />
            <path d="M-10 60 Q90 20 160 -10 H-10 Z" fill="#D5E6F5" />
            <rect x="228" y="140" width="60" height="62" rx="6" fill="#DCE9D6" />
            <rect x="372" y="150" width="80" height="54" rx="6" fill="#DCE9D6" />
            <g stroke="#FFFFFF" fill="none" strokeLinecap="round">
              <path d="M-10 155 H490 M210 -10 V310 M300 -10 V310" strokeWidth="13" />
              <path
                d="M125 -10 V310 M-10 122 H490 M-10 215 H490 M360 -10 V310 M-10 60 H490 M440 -10 V310 M50 -10 V310"
                strokeWidth="7"
              />
              <path d="M300 102 H490 M-10 280 L170 190" strokeWidth="7" />
            </g>
            <motion.path
              d={ROUTE_D}
              fill="none"
              stroke="#3D5AFE"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: s >= 1 ? 1 : 0, opacity: s >= 1 ? 1 : 0 }}
              transition={{ duration: s === 1 ? 1.9 : 0.3, ease: 'easeInOut' }}
            />
            {/* Clinic */}
            {s === 4 ? (
              <motion.circle
                cx="355"
                cy="102"
                fill="#047857"
                initial={{ r: 12, opacity: 0.4 }}
                animate={{ r: 34, opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
              />
            ) : null}
            <circle cx="355" cy="102" r="13" fill={s === 4 ? '#047857' : '#0F0D0B'} />
            <path
              d="M355 96 V108 M349 102 H361"
              stroke="#FFF"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <text x="355" y="134" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F0D0B">
              Clinic
            </text>
            {/* Meera */}
            <motion.g
              initial={false}
              animate={
                travelling
                  ? { x: ROUTE.map((p) => p[0]), y: ROUTE.map((p) => p[1]), opacity: 1 }
                  : { x: s === 4 ? 355 : 125, y: s === 4 ? 102 : 190, opacity: s === 4 ? 0 : 1 }
              }
              transition={
                travelling
                  ? { duration: 2.35, times: ROUTE_TIMES, ease: 'linear' }
                  : { duration: 0.25 }
              }
            >
              <motion.circle
                fill="#3D5AFE"
                initial={{ r: 10, opacity: 0.35 }}
                animate={{ r: [10, 24], opacity: [0.35, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
              />
              <circle r="9.5" fill="#3D5AFE" stroke="#FFF" strokeWidth="3" />
            </motion.g>
            <text
              x="146"
              y="196"
              fontSize="13"
              fontWeight="600"
              fill="#0F0D0B"
              opacity={s < 3 ? 1 : 0}
            >
              Home
            </text>
          </svg>
        </motion.div>

        <Reveal on={s === 1} delay={0.9} className="absolute inset-x-0 top-6 flex justify-center">
          <span className="flex items-center gap-2 whitespace-nowrap rounded-full bg-obsidian px-4 py-2 text-[14px] font-semibold text-white shadow-medium">
            <Navigation size={14} /> 40 min away
          </span>
        </Reveal>
        <Reveal on={s === 2} className="absolute inset-x-4 top-3 flex justify-center">
          <Panel className="flex items-center gap-3 px-3.5 py-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <MessageCircle size={18} />
            </span>
            <Lines title="Time to leave, Meera" sub="Reach just in time" />
            <span className="text-[12px] text-subtle">now</span>
          </Panel>
        </Reveal>
        <Reveal on={s === 4} className="absolute inset-x-4 top-3 flex justify-center">
          <Panel className="flex items-center gap-3 px-3.5 py-2.5">
            <Initials className="bg-primary-500 text-white">R</Initials>
            <Lines title="Ritu is calling" sub="Please go in" />
            <Waveform on={s === 4} tone="bg-primary-500" />
          </Panel>
        </Reveal>

        <div className="absolute inset-x-4 bottom-3 flex justify-center">
          <Panel className="grid grid-cols-3 divide-x divide-neutral-200 py-2.5 text-center">
            <span>
              <span className="block text-[12px] text-subtle">Token</span>
              <span className="block text-[20px] font-semibold leading-6 text-obsidian">14</span>
            </span>
            <span>
              <span className="block text-[12px] text-subtle">Ahead of her</span>
              <span className="block text-[20px] font-semibold leading-6 text-obsidian">
                <Count value={q.ahead} start={5} duration={2} />
              </span>
            </span>
            <span>
              <span className="block text-[12px] text-subtle">Her turn</span>
              <span
                className={cn(
                  'block text-[20px] font-semibold leading-6 transition-colors',
                  s === 4 ? 'text-emerald-700' : 'text-primary-600',
                )}
              >
                {s === 4 ? (
                  'Now'
                ) : (
                  <>
                    <Count value={q.mins} start={75} duration={2.2} /> min
                  </>
                )}
              </span>
            </span>
          </Panel>
        </div>
      </>
    );
  },
};

/* ─── WhatsApp ─────────────────────────────────────────────────── */

type Message = {
  mine?: boolean;
  label?: string;
  text: string;
  time: string;
  options?: readonly string[];
};
const CHAT: readonly Message[] = [
  { mine: true, text: 'Hi', time: 'Mon 8:12 PM' },
  { label: 'Appointment booked', text: 'Tuesday, 5:30 PM with Dr. Sharma', time: 'Mon 8:13 PM' },
  { label: 'Reminder', text: 'Your visit is today at 5:30 PM', time: 'Tue 2:30 PM' },
  {
    label: 'You missed your visit',
    text: 'Pick a new time',
    time: 'Tue 7:00 PM',
    options: ['Wed 6 PM', 'Thu 5 PM'],
  },
  { label: 'After your visit', text: 'How are you feeling today?', time: 'Thu 10:00 AM' },
];

const whatsapp: Story = {
  captions: [
    'Meera just types “Hi” on WhatsApp.',
    'Her appointment is booked in the chat.',
    'She gets a reminder before the visit.',
    'Missed it? She is offered a new time.',
    'After the visit, a care message goes out.',
  ],
  Art: ({ s }) => (
    <Layer on className="items-stretch !pb-0">
      <Panel className="flex flex-col overflow-hidden !rounded-b-none">
        <div className="flex items-center gap-3 bg-[#075E54] px-4 py-2.5 text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
            <Stethoscope size={16} />
          </span>
          <span className="flex items-center gap-1.5 text-[14px] font-semibold">
            Sharma Clinic <BadgeCheck size={15} />
          </span>
        </div>
        <div className="relative flex-1 overflow-hidden bg-[#EFEAE2]">
          <div className="absolute inset-x-3 bottom-3 flex flex-col gap-2">
            {CHAT.slice(0, s + 1).map((m) => (
              <motion.div
                key={m.time}
                layout="position"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
                className={cn(
                  'w-fit min-w-[84px] max-w-[88%] rounded-xl px-3 py-2 shadow-sm',
                  m.mine ? 'ml-auto bg-[#D9FDD3]' : 'bg-white',
                )}
              >
                {m.label ? (
                  <span className="block text-[14px] font-semibold leading-5 text-obsidian">
                    {m.label}
                  </span>
                ) : null}
                <span className="block text-[14px] leading-5 text-obsidian/85">{m.text}</span>
                {m.options ? (
                  <span className="mt-2 flex gap-2">
                    {m.options.map((o) => (
                      <span
                        key={o}
                        className="rounded-lg border border-emerald-600/40 px-3 py-1.5 text-[13px] font-semibold text-emerald-700"
                      >
                        {o}
                      </span>
                    ))}
                  </span>
                ) : null}
                <span className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-neutral-500">
                  {m.time}
                  {m.mine ? <CheckCheck size={13} className="text-sky-500" /> : null}
                </span>
              </motion.div>
            ))}
            {s < CHAT.length - 1 ? (
              <motion.div
                key={`typing-${s}`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 32 }}
                transition={{ duration: 0.5, delay: 1.2, ease: EASE }}
                className="flex w-fit items-center gap-1 overflow-hidden rounded-xl bg-white px-3 shadow-sm"
              >
                {[0, 1, 2].map((d) => (
                  <motion.span
                    key={d}
                    className="h-1.5 w-1.5 rounded-full bg-neutral-400"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                  />
                ))}
              </motion.div>
            ) : null}
          </div>
        </div>
      </Panel>
    </Layer>
  ),
};

/* ─── Patient records: loose files become one profile ──────────── */

const FILES = [
  { Icon: FlaskConical, title: 'Blood report', sub: '12 March', x: '-20%', y: -78, r: -7 },
  { Icon: Scan, title: 'X-ray', sub: '4 February', x: '20%', y: -34, r: 6 },
  { Icon: FileText, title: 'Visit notes', sub: '18 January', x: '-14%', y: 40, r: 4 },
] as const;

const patients: Story = {
  captions: [
    'Reports, scans and notes, all in different places.',
    'Engageo brings them into one patient profile.',
    'The doctor sees the full history in seconds.',
    'Today’s prescription is saved there too.',
  ],
  Art: ({ s }) => (
    <Layer on>
      <div className="relative h-[262px] w-full max-w-[390px]">
        <Reveal on={s >= 1} className="absolute inset-0">
          <Panel className="h-full p-3.5">
            <div className="flex items-center gap-3">
              <Initials className="bg-obsidian text-white">MT</Initials>
              <Lines title="Meera T." sub="34 years, Pune" />
              <Tag tone={s === 3 ? 'green' : 'grey'}>{s === 3 ? '4 records' : '3 records'}</Tag>
            </div>
          </Panel>
        </Reveal>
        {FILES.map(({ Icon, title, sub, x, y, r }, i) => (
          <motion.div
            key={title}
            className="absolute inset-x-3.5 top-[62px]"
            initial={false}
            animate={
              s === 0
                ? { x, y: 62 + y, rotate: r, scale: 0.92 }
                : { x: '0%', y: i * 48 + (s === 3 ? 48 : 0), rotate: 0, scale: 1 }
            }
            transition={{ duration: 1.3, delay: s === 1 ? i * 0.3 : 0, ease: EASE }}
          >
            <motion.div
              initial={{ y: 0 }}
              animate={s === 0 ? { y: [0, i % 2 ? 7 : -7, 0] } : { y: 0 }}
              transition={
                s === 0
                  ? { duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.5 }
              }
            >
              <div
                className={cn(
                  'mx-auto flex h-11 items-center gap-3 rounded-xl border bg-white px-2 transition-[border-color,box-shadow,width] duration-700',
                  s === 0
                    ? 'w-[190px] border-neutral-200 shadow-medium'
                    : 'w-full border-neutral-200',
                )}
              >
                <IconBox Icon={Icon} tone={s === 2 ? 'blue' : 'grey'} />
                <Lines title={title} />
                {s > 0 ? <span className="pr-1 text-[12px] text-subtle">{sub}</span> : null}
              </div>
            </motion.div>
          </motion.div>
        ))}
        <Reveal on={s === 3} delay={0.25} className="absolute inset-x-3.5 top-[62px]">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-emerald-600/40 bg-emerald-50 px-2">
            <IconBox Icon={Pill} tone="green" />
            <Lines title="Prescription" />
            <span className="pr-1 text-[12px] font-semibold text-emerald-700">Today</span>
          </div>
        </Reveal>
      </div>
    </Layer>
  ),
};

/* ─── Doctors: the day as a schedule ───────────────────────────── */

const DOCTORS = [
  { name: 'Dr. Sharma', from: 0, to: 0.7 },
  { name: 'Dr. Rao', from: 0.25, to: 0.85 },
  { name: 'Dr. Iyer', from: 0.35, to: 1 },
] as const;

const doctors: Story = {
  captions: [
    'Set each doctor’s hours once.',
    'Dr. Rao is on leave? Her slots close.',
    'Her patient moves to a doctor who is free.',
    'You always know who is busy and who is free.',
  ],
  Art: ({ s }) => (
    <Layer on>
      <Panel className="p-4">
        <div className="flex pl-[88px] text-[12px] tabular-nums text-subtle">
          {['10 AM', '1 PM', '4 PM'].map((t) => (
            <span key={t} className="flex-1">
              {t}
            </span>
          ))}
        </div>
        <div className="relative mt-2">
          {DOCTORS.map((d, i) => {
            const leave = i === 1 && s >= 1;
            return (
              <div key={d.name} className="flex h-[58px] items-center border-t border-neutral-100">
                <span className="w-[88px] shrink-0">
                  <span className="block text-[14px] font-semibold leading-5 text-obsidian">
                    {d.name}
                  </span>
                  <span
                    className={cn(
                      'block text-[12px] font-semibold leading-4',
                      s < 3 || leave
                        ? 'text-subtle'
                        : i === 2
                          ? 'text-amber-700'
                          : 'text-emerald-700',
                    )}
                  >
                    {leave ? 'On leave' : s === 3 ? (i === 2 ? 'Busy' : 'Free') : 'Available'}
                  </span>
                </span>
                <span className="relative h-9 flex-1 rounded-lg bg-neutral-100">
                  <motion.span
                    className={cn(
                      'absolute inset-y-0 rounded-lg transition-colors duration-700',
                      leave ? 'bg-neutral-200' : 'bg-primary-100',
                    )}
                    style={{ left: `${d.from * 100}%`, right: `${(1 - d.to) * 100}%`, originX: 0 }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.3, delay: i * 0.3, ease: EASE }}
                  />
                </span>
              </div>
            );
          })}
          {/* The booking that moves from Dr. Rao to Dr. Iyer */}
          <div className="pointer-events-none absolute inset-y-0 left-[88px] right-0">
            <motion.span
              className={cn(
                'absolute left-[46%] top-[11px] z-10 flex h-9 w-[76px] items-center justify-center rounded-lg text-[13px] font-semibold text-white shadow-medium transition-colors duration-500',
                s === 1 ? 'bg-amber-600' : 'bg-primary-500',
              )}
              initial={false}
              animate={{ y: s >= 2 ? 116 : 58, scale: s === 1 ? 1.06 : 1 }}
              transition={{ duration: 1.3, ease: EASE }}
            >
              Meera
            </motion.span>
            <motion.span
              className="absolute -top-1 bottom-0 w-0.5 rounded-full bg-accent-500"
              initial={false}
              animate={{ left: s === 3 ? '52%' : '4%', opacity: s === 3 ? 1 : 0 }}
              transition={{ duration: 1.8, ease: EASE }}
            />
          </div>
        </div>
      </Panel>
    </Layer>
  ),
};

/* ─── Billing ──────────────────────────────────────────────────── */

/** Decorative code pattern for the UPI step. It does not encode anything. */
const QR = Array.from({ length: 169 }, (_, i) => {
  const x = i % 13;
  const y = Math.floor(i / 13);
  const corner = (x < 4 && y < 4) || (x > 8 && y < 4) || (x < 4 && y > 8);
  return !corner && (x * 7 + y * 5 + x * y * 3) % 5 < 2;
});

const billing: Story = {
  captions: [
    'The visit ends. Meera’s bill is already open.',
    'Her treatments are added for you.',
    'She scans and pays by UPI.',
    'The bill is marked paid by itself.',
    'If anyone still owes money, you see it.',
  ],
  Art: ({ s }) => (
    <>
      <Layer on={s < 4}>
        <Panel className="relative overflow-hidden p-4">
          <div className="flex items-center gap-3 border-b border-neutral-100 pb-3">
            <Initials className="bg-obsidian text-white">MT</Initials>
            <Lines title="Meera T." sub="Bill no. 1042" />
            <Tag tone={s >= 3 ? 'green' : 'amber'}>{s >= 3 ? 'Paid' : 'Unpaid'}</Tag>
          </div>
          {[
            ['Consultation', '₹800'],
            ['Skin peel', '₹2,500'],
            ['Moisturiser', '₹450'],
          ].map(([item, price], i) => (
            <div key={item} className="relative">
              <motion.span
                className="absolute left-0 top-3 h-3 rounded bg-neutral-100"
                style={{ width: `${46 + i * 12}%` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: s === 0 ? [0.3, 1, 0.3] : 0 }}
                transition={
                  s === 0
                    ? { duration: 1.3, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }
                    : { duration: 0.4, delay: i * 0.5 }
                }
              />
              <Reveal on={s >= 1} delay={s === 1 ? i * 0.5 : 0}>
                <div className="flex h-9 items-center justify-between text-[14px]">
                  <span className="text-obsidian/80">{item}</span>
                  <span className="font-semibold tabular-nums text-obsidian">{price}</span>
                </div>
              </Reveal>
            </div>
          ))}
          <div className="mt-2 flex items-end justify-between border-t border-neutral-100 pt-3">
            <span className="text-[14px] font-semibold text-obsidian">Total</span>
            <span className="font-display text-[28px] font-semibold leading-8 tracking-tight text-obsidian">
              <Count value={s >= 1 ? 3750 : 0} prefix="₹" />
            </span>
          </div>
          <motion.div
            className="absolute inset-0 flex items-center justify-center gap-5 bg-white px-4"
            initial={false}
            animate={{ y: s === 2 ? '0%' : '102%' }}
            transition={{ duration: 1, ease: EASE }}
          >
            <span className="relative block h-[150px] w-[150px] shrink-0 overflow-hidden rounded-xl border border-neutral-200 p-2.5">
              <svg viewBox="0 0 13 13" className="h-full w-full" shapeRendering="crispEdges">
                {QR.map((v, i) =>
                  v ? (
                    <rect
                      key={i}
                      x={i % 13}
                      y={Math.floor(i / 13)}
                      width="1"
                      height="1"
                      fill="#0F0D0B"
                    />
                  ) : null,
                )}
                {[
                  [0, 0],
                  [10, 0],
                  [0, 10],
                ].map(([x, y]) => (
                  <g key={`${x}-${y}`}>
                    <rect x={x} y={y} width="3" height="3" fill="#0F0D0B" />
                    <rect x={x! + 0.6} y={y! + 0.6} width="1.8" height="1.8" fill="#FFF" />
                    <rect x={x! + 1} y={y! + 1} width="1" height="1" fill="#0F0D0B" />
                  </g>
                ))}
              </svg>
              {s === 2 ? (
                <motion.span
                  className="absolute inset-x-0 h-0.5 bg-primary-500 shadow-[0_0_12px_2px_rgba(61,90,254,0.5)]"
                  animate={{ top: ['6%', '94%', '6%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
              ) : null}
            </span>
            <span>
              <span className="block text-[13px] text-subtle">Pay by UPI</span>
              <span className="block font-display text-[26px] font-semibold tracking-tight text-obsidian">
                ₹3,750
              </span>
            </span>
          </motion.div>
        </Panel>
      </Layer>
      <Layer on={s === 4}>
        <Panel className="p-4">
          <div className="flex items-baseline justify-between pb-3">
            <span className="text-[14px] font-semibold text-obsidian">Today’s bills</span>
            <span className="text-[14px] font-semibold text-amber-800">₹500 to collect</span>
          </div>
          {[
            ['MT', 'Meera T.', '₹3,750', 'Paid'],
            ['RK', 'Rahul K.', '₹1,300', '₹500 due'],
            ['KP', 'Kavya P.', '₹800', 'Paid'],
          ].map(([ini, name, total, status], i) => (
            <Reveal key={name} on={s === 4} delay={0.2 + i * 0.35}>
              <div
                className={cn(
                  'flex h-[54px] items-center gap-3 rounded-xl px-2.5',
                  i === 1 ? 'bg-amber-50' : '',
                )}
              >
                <Initials>{ini!}</Initials>
                <Lines title={name!} sub={total} />
                <Tag tone={i === 1 ? 'amber' : 'green'}>{status!}</Tag>
              </div>
            </Reveal>
          ))}
        </Panel>
      </Layer>
    </>
  ),
};

/* ─── Inventory ────────────────────────────────────────────────── */

const SUNSCREEN = [12, 11, 3, 3, 30];
const inventory: Story = {
  captions: [
    'Every medicine and product, counted live.',
    'Sell one at billing and the count drops by itself.',
    'Running low? Engageo warns you early.',
    'It also flags what will expire soon.',
    'You reorder in time and never run out.',
  ],
  Art: ({ s }) => {
    const low = s === 2 || s === 3;
    const rows = [
      {
        name: 'Sunscreen',
        n: SUNSCREEN[s]!,
        tag: low ? 'Low stock' : s === 1 ? '1 sold' : s === 4 ? 'Restocked' : null,
        tone: low ? ('amber' as const) : s === 4 ? ('green' as const) : ('blue' as const),
        meter: low ? 'bg-amber-500' : s === 4 ? 'bg-emerald-600' : 'bg-primary-500',
        focus: s !== 3 && s !== 0,
      },
      {
        name: 'Vitamin C',
        n: 18,
        tag: s === 3 ? 'Expires in 20 days' : null,
        tone: 'amber' as const,
        meter: s === 3 ? 'bg-amber-500' : 'bg-primary-500',
        focus: s === 3,
      },
      {
        name: 'Paracetamol 650',
        n: 24,
        tag: null,
        tone: 'grey' as const,
        meter: 'bg-primary-500',
        focus: false,
      },
    ];
    return (
      <Layer on>
        <Panel className="p-2.5">
          {rows.map((r) => (
            <motion.div
              key={r.name}
              initial={false}
              animate={{ opacity: s === 0 || r.focus ? 1 : 0.45 }}
              transition={{ duration: 0.7 }}
              className={cn(
                'rounded-xl px-3 py-3 transition-colors duration-700',
                r.focus && (r.tone === 'amber' ? 'bg-amber-50/70' : 'bg-neutral-50'),
              )}
            >
              <div className="flex h-7 items-center gap-2">
                <span className="min-w-0 truncate text-[14px] font-semibold text-obsidian">
                  {r.name}
                </span>
                {r.tag ? <Tag tone={r.tone}>{r.tag}</Tag> : null}
                <span className="ml-auto text-[20px] font-semibold text-obsidian">
                  <Count value={r.n} start={0} />
                </span>
              </div>
              <div className="mt-2">
                <Meter value={r.n / 30} tone={r.meter} />
              </div>
            </motion.div>
          ))}
        </Panel>
      </Layer>
    );
  },
};

/* ─── Staff ────────────────────────────────────────────────────── */

const TEAM = [
  { ini: 'AS', name: 'Asha', role: 'Reception', at: '8:55 AM', opens: 'Queue', done: 32 },
  { ini: 'VK', name: 'Vikas', role: 'Accounts', at: '9:02 AM', opens: 'Bills', done: 21 },
  { ini: 'NJ', name: 'Neha', role: 'Nurse', at: '8:48 AM', opens: 'Records', done: 27 },
] as const;

const staff: Story = {
  captions: [
    'Your team checks in, and attendance is done.',
    'Each person gets a role.',
    'They can open only what their job needs.',
    'You see how much work each person handled.',
  ],
  Art: ({ s }) => (
    <Layer on>
      <Panel className="p-4">
        <div className="flex justify-between pb-2 text-[13px] text-subtle">
          <span>Team</span>
          <motion.span
            key={s}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            {['Checked in', 'Role', 'Can open', 'Tasks today'][s]}
          </motion.span>
        </div>
        {TEAM.map((m, i) => (
          <div
            key={m.name}
            className="flex h-[62px] items-center gap-3 border-t border-neutral-100"
          >
            <Initials className="bg-obsidian text-white">{m.ini}</Initials>
            <Lines title={m.name} sub={s >= 2 ? m.role : undefined} />
            <motion.span
              key={s}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: i * 0.3, ease: EASE }}
              className="flex items-center gap-2"
            >
              {s === 0 ? (
                <>
                  <span className="text-[14px] font-semibold tabular-nums text-obsidian">
                    {m.at}
                  </span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <Check size={12} strokeWidth={3} />
                  </span>
                </>
              ) : null}
              {s === 1 ? <Tag tone="blue">{m.role}</Tag> : null}
              {s === 2
                ? TEAM.map((t) => (
                    <span
                      key={t.opens}
                      className={cn(
                        'flex h-7 items-center justify-center rounded-md text-[12px] font-semibold',
                        t.opens === m.opens
                          ? 'bg-primary-500 px-2.5 text-white'
                          : 'w-7 bg-neutral-100 text-neutral-400',
                      )}
                    >
                      {t.opens === m.opens ? t.opens : <Lock size={12} />}
                    </span>
                  ))
                : null}
              {s === 3 ? (
                <>
                  <span className="w-24 sm:w-32">
                    <Meter value={m.done / 34} />
                  </span>
                  <span className="w-6 text-right text-[15px] font-semibold tabular-nums text-obsidian">
                    {m.done}
                  </span>
                </>
              ) : null}
            </motion.span>
          </div>
        ))}
      </Panel>
    </Layer>
  ),
};

/* ─── Multi-branch ─────────────────────────────────────────────── */

const BRANCHES = [
  { name: 'Kothrud', visits: 42 },
  { name: 'Baner', visits: 31 },
  { name: 'Aundh', visits: 9 },
] as const;

const branches: Story = {
  captions: [
    'You run three clinics in different areas.',
    'Each one sends its numbers to you, live.',
    'See all of them together on one screen.',
    'One is quiet today? You spot it right away.',
  ],
  Art: ({ s }) => (
    <Layer on className="flex-col">
      <div className="grid w-full max-w-[390px] grid-cols-3 gap-2.5">
        {BRANCHES.map((b, i) => {
          const quiet = s === 3 && i === 2;
          return (
            <div
              key={b.name}
              className={cn(
                'rounded-xl border bg-white px-3 py-3 transition-[border-color,box-shadow,opacity] duration-700',
                quiet ? 'border-amber-500 shadow-medium' : 'border-neutral-200',
                s === 3 && !quiet && 'opacity-50',
              )}
            >
              <span className="flex items-center gap-1 text-[13px] font-semibold text-obsidian">
                <MapPin
                  size={13}
                  className={cn('shrink-0', quiet ? 'text-amber-700' : 'text-primary-500')}
                />
                {b.name}
              </span>
              <span className="mt-1.5 block text-[22px] font-semibold leading-7 text-obsidian">
                <Count value={b.visits} start={0} duration={2} />
              </span>
              <span
                className={cn(
                  'block text-[12px]',
                  quiet ? 'font-semibold text-amber-800' : 'text-subtle',
                )}
              >
                {quiet ? 'Usually 28' : 'visits'}
              </span>
            </div>
          );
        })}
      </div>
      <svg viewBox="0 0 390 44" className="h-11 w-full max-w-[390px]" preserveAspectRatio="none">
        {[62, 195, 328].map((x, i) => (
          <g key={x} fill="none" strokeWidth="2">
            <path
              d={`M${x} 0 V14 Q${x} 22 ${x === 195 ? 195 : x < 195 ? x + 8 : x - 8} 22 H195 V44`}
              stroke="#E4DDD5"
            />
            <motion.path
              d={`M${x} 0 V14 Q${x} 22 ${x === 195 ? 195 : x < 195 ? x + 8 : x - 8} 22 H195 V44`}
              stroke="#3D5AFE"
              initial={false}
              animate={{ pathLength: s >= 1 ? 1 : 0, opacity: s >= 1 ? 1 : 0 }}
              transition={{ duration: 1.3, delay: s === 1 ? i * 0.25 : 0, ease: 'easeInOut' }}
            />
            <motion.path
              d={`M${x} 0 V14 Q${x} 22 ${x === 195 ? 195 : x < 195 ? x + 8 : x - 8} 22 H195 V44`}
              stroke="#FFF"
              strokeDasharray="5 19"
              initial={false}
              animate={{ strokeDashoffset: [24, 0], opacity: s >= 1 ? 1 : 0 }}
              transition={{
                strokeDashoffset: { duration: 0.9, repeat: Infinity, ease: 'linear' },
                opacity: { duration: 0.4, delay: s === 1 ? 1 : 0 },
              }}
            />
          </g>
        ))}
      </svg>
      <Panel className="px-4 py-3.5">
        <div className="flex items-end justify-between">
          <span>
            <span className="block text-[13px] text-subtle">All clinics, visits today</span>
            <span className="block font-display text-[30px] font-semibold leading-9 tracking-tight text-obsidian">
              <Count value={s >= 1 ? 82 : 0} />
            </span>
          </span>
          <Tag tone={s === 3 ? 'amber' : s === 0 ? 'grey' : 'green'}>
            {s === 3 ? 'Aundh is quiet' : s === 0 ? 'Waiting' : 'Live'}
          </Tag>
        </div>
        <div className="mt-3 flex h-2.5 gap-1">
          {BRANCHES.map((b, i) => (
            <motion.span
              key={b.name}
              className={cn(
                'rounded-full transition-colors duration-700',
                i === 0
                  ? 'bg-primary-500'
                  : i === 1
                    ? 'bg-primary-300'
                    : s === 3
                      ? 'bg-amber-500'
                      : 'bg-primary-200',
              )}
              style={{ flexGrow: b.visits, flexBasis: 0, originX: 0 }}
              initial={false}
              animate={{ scaleX: s >= 2 ? 1 : 0, opacity: s >= 2 ? 1 : 0 }}
              transition={{ duration: 1, delay: s === 2 ? i * 0.35 : 0, ease: EASE }}
            />
          ))}
        </div>
      </Panel>
    </Layer>
  ),
};

/* ─── Analytics ────────────────────────────────────────────────── */

const WEEK = [
  ['Mon', 0.48],
  ['Tue', 0.6],
  ['Wed', 0.54],
  ['Thu', 0.76],
  ['Fri', 0.7],
  ['Sat', 1],
] as const;
const FREE = [2, 7, 10];
const HOURS = ['10', '11', '12', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

const analytics: Story = {
  captions: [
    'See what your clinic earned this week.',
    'Know which day works best for you.',
    'See how many patients come back.',
    'Find the empty hours you can still fill.',
  ],
  Art: ({ s }) => (
    <>
      <Layer on={s <= 1}>
        <Panel className="p-4">
          <span className="block text-[13px] text-subtle">Earned this week</span>
          <span className="flex items-center gap-3">
            <span className="font-display text-[30px] font-semibold leading-9 tracking-tight text-obsidian">
              ₹2,14,500
            </span>
            <Tag tone="green">12% up</Tag>
          </span>
          <div className="mt-4 flex h-[132px] items-end gap-2.5">
            {WEEK.map(([day, h], i) => {
              const best = i === 5 && s === 1;
              return (
                <span key={day} className="flex h-full flex-1 flex-col justify-end text-center">
                  <motion.span
                    className={cn(
                      'block w-full rounded-md transition-colors duration-700',
                      best ? 'bg-primary-500' : s === 1 ? 'bg-primary-100' : 'bg-primary-300',
                    )}
                    style={{ height: `${h * 106}px`, originY: 1 }}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 1.1, delay: i * 0.2, ease: EASE }}
                  />
                  <span
                    className={cn(
                      'mt-1.5 text-[12px]',
                      best ? 'font-semibold text-obsidian' : 'text-subtle',
                    )}
                  >
                    {day}
                  </span>
                </span>
              );
            })}
          </div>
        </Panel>
      </Layer>
      <Layer on={s === 2}>
        <Panel className="flex items-center gap-6 p-5">
          <span className="relative block h-[136px] w-[136px] shrink-0">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="50" fill="none" stroke="#F3EFEA" strokeWidth="12" />
              <motion.circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#3D5AFE"
                strokeWidth="12"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: s === 2 ? 0.6 : 0 }}
                transition={{ duration: 1.7, ease: EASE }}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-display text-[30px] font-semibold tracking-tight text-obsidian">
              <Count value={s === 2 ? 60 : 0} />%
            </span>
          </span>
          <span>
            <span className="block whitespace-nowrap text-[16px] font-semibold leading-6 text-obsidian">
              Came back
            </span>
            <span className="mt-1 block text-[14px] leading-5 text-subtle">
              6 of every 10 patients return for a second visit
            </span>
          </span>
        </Panel>
      </Layer>
      <Layer on={s === 3}>
        <Panel className="p-4">
          <div className="flex items-center justify-between pb-3">
            <span className="text-[14px] font-semibold text-obsidian">Dr. Sharma, today</span>
            <Tag tone="green">3 hours free</Tag>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {HOURS.map((h, i) => {
              const free = FREE.includes(i);
              return (
                <motion.span
                  key={h}
                  initial={false}
                  animate={{ opacity: s === 3 ? 1 : 0 }}
                  transition={{ duration: 0.6, delay: s === 3 ? 0.1 + i * 0.11 : 0 }}
                  className={cn(
                    'flex h-[52px] flex-col items-center justify-center rounded-lg text-[13px] font-semibold tabular-nums leading-4',
                    free
                      ? 'border border-emerald-600 bg-emerald-50 text-emerald-700'
                      : 'bg-neutral-100 text-neutral-500',
                  )}
                >
                  {h}:00
                  <span className="text-[11px] font-medium">{free ? 'Free' : 'Booked'}</span>
                </motion.span>
              );
            })}
          </div>
        </Panel>
      </Layer>
    </>
  ),
};

/* ─── Patient acquisition ──────────────────────────────────────── */

const acquisition: Story = {
  captions: [
    'Rahul looks for a skin doctor nearby.',
    'He finds your clinic on Engageo.',
    'He asks for an appointment in one tap.',
    'The request reaches your front desk.',
    'A new patient is on your list.',
  ],
  Art: ({ s }) => (
    <>
      <Layer on={s <= 2} className="flex-col gap-3">
        <Panel className="flex items-center gap-3 !rounded-full px-4 py-3">
          <Search size={17} className="text-subtle" />
          <motion.span
            className="text-[15px] font-medium text-obsidian"
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 1.6, delay: 0.3, ease: 'linear' }}
          >
            Skin doctor near me
          </motion.span>
        </Panel>
        <Reveal on={s >= 1} className="flex w-full justify-center">
          <Panel className="p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-500 text-white">
                <Stethoscope size={22} />
              </span>
              <Lines title="Your clinic" sub="Skin care, 1.2 km away" />
              <span className="flex items-center gap-1 text-[14px] font-semibold text-obsidian">
                <Star size={14} className="fill-amber-400 text-amber-400" /> 4.8
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {['11:00 AM', '4:00 PM', '6:30 PM'].map((t, i) => (
                <span
                  key={t}
                  className={cn(
                    'rounded-lg border py-2 text-center text-[13px] font-semibold tabular-nums transition-colors duration-500',
                    i === 1 && s === 2
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-neutral-200 text-obsidian',
                  )}
                >
                  {t}
                </span>
              ))}
            </div>
            <motion.span
              className={cn(
                'mt-3 flex h-11 items-center justify-center gap-2 rounded-xl text-[14px] font-semibold text-white transition-colors duration-500',
                s === 2 ? 'bg-emerald-700' : 'bg-primary-500',
              )}
              initial={false}
              animate={{ scale: s === 2 ? [1, 0.96, 1] : 1 }}
              transition={{ duration: 0.7 }}
            >
              {s === 2 ? <Check size={16} strokeWidth={2.5} /> : null}
              {s === 2 ? 'Request sent' : 'Book appointment'}
            </motion.span>
          </Panel>
        </Reveal>
      </Layer>
      <Layer on={s >= 3}>
        <Panel className="p-4">
          <span className="block pb-3 text-[14px] font-semibold text-obsidian">
            Front desk, today
          </span>
          <Reveal on={s >= 3} delay={0.25}>
            <div
              className={cn(
                'flex h-[62px] items-center gap-3 rounded-xl border px-3 transition-colors duration-700',
                s === 4
                  ? 'border-emerald-600/40 bg-emerald-50'
                  : 'border-primary-300 bg-primary-50',
              )}
            >
              <IconBox
                Icon={s === 4 ? CalendarCheck : UserPlus}
                tone={s === 4 ? 'green' : 'blue'}
              />
              <Lines title="Rahul K." sub="4:00 PM" />
              <Tag tone={s === 4 ? 'green' : 'blue'}>{s === 4 ? 'Confirmed' : 'New request'}</Tag>
            </div>
          </Reveal>
          {[
            ['MT', 'Meera T.', '4:30 PM, follow-up'],
            ['KP', 'Kavya P.', '5:00 PM, consultation'],
          ].map(([ini, name, sub]) => (
            <div key={name} className="flex h-[58px] items-center gap-3 px-3 opacity-60">
              <Initials>{ini!}</Initials>
              <Lines title={name!} sub={sub} />
            </div>
          ))}
        </Panel>
      </Layer>
    </>
  ),
};

/* ─── Marketing ────────────────────────────────────────────────── */

const NEARBY = [
  [150, 92],
  [196, 58],
  [286, 72],
  [322, 128],
  [272, 196],
  [178, 206],
  [132, 152],
  [226, 226],
] as const;
const ADS = [
  { name: 'Google', seen: 1840, asked: 24, came: 16 },
  { name: 'Instagram', seen: 2310, asked: 18, came: 9 },
] as const;

const slideIn = (delay: number) => ({
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.2, delay, ease: EASE },
});

const marketing: Story = {
  captions: [
    'We run your ads on Google and Instagram.',
    'People near your clinic see them.',
    'They tap and ask for an appointment.',
    'You see which ad brought each patient.',
  ],
  Art: ({ s }) => (
    <>
      <Layer on={s === 0} className="gap-3">
        <div className="flex w-full max-w-[390px] gap-3">
          <motion.div className="flex flex-1" {...slideIn(0.1)}>
            <Panel className="p-3.5">
              <span className="block text-[13px] font-semibold text-obsidian">Google</span>
              <span className="mt-3 block text-[12px] font-semibold text-subtle">Sponsored</span>
              <span className="mt-1 block text-[15px] font-semibold leading-5 text-primary-700">
                Skin clinic near you
              </span>
              <span className="mt-1.5 block text-[13px] leading-[18px] text-subtle">
                Book today. Evening slots open.
              </span>
              <span className="mt-3 block rounded-lg border border-neutral-200 py-2 text-center text-[13px] font-semibold text-obsidian">
                Book
              </span>
            </Panel>
          </motion.div>
          <motion.div className="flex flex-1" {...slideIn(0.8)}>
            <Panel className="overflow-hidden">
              <span className="block px-3.5 pb-2.5 pt-3.5 text-[13px] font-semibold text-obsidian">
                Instagram
              </span>
              <span className="flex h-[92px] items-end bg-gradient-to-br from-accent-300 via-accent-500 to-primary-600 p-3 text-[15px] font-semibold leading-5 text-white">
                Healthy skin starts here
              </span>
              <span className="block px-3.5 py-3 text-[13px] font-semibold text-primary-700">
                Book now
              </span>
            </Panel>
          </motion.div>
        </div>
      </Layer>

      <Layer on={s === 1} className="!p-0">
        <svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="480" height="300" fill="#EFEBE4" />
          <g stroke="#FFF" fill="none">
            <path d="M-10 142 H490 M232 -10 V310" strokeWidth="13" />
            <path
              d="M-10 62 H490 M-10 226 H490 M110 -10 V310 M350 -10 V310 M-10 300 L240 60"
              strokeWidth="7"
            />
          </g>
          {s === 1
            ? [0, 1].map((i) => (
                <motion.circle
                  key={i}
                  cx="232"
                  cy="142"
                  fill="#3D5AFE"
                  initial={{ r: 14, opacity: 0.26 }}
                  animate={{ r: 122, opacity: 0 }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: i * 1.2, ease: 'easeOut' }}
                />
              ))
            : null}
          <circle
            cx="232"
            cy="142"
            r="118"
            fill="#3D5AFE"
            fillOpacity="0.07"
            stroke="#3D5AFE"
            strokeOpacity="0.4"
            strokeDasharray="4 5"
          />
          {NEARBY.map(([x, y], i) => (
            <motion.circle
              key={x}
              cx={x}
              cy={y}
              stroke="#FFF"
              strokeWidth="2.5"
              initial={{ r: 0, fill: '#A09890' }}
              animate={{ r: s === 1 ? 8 : 0, fill: s === 1 ? '#3D5AFE' : '#A09890' }}
              transition={{ duration: 0.7, delay: s === 1 ? 0.2 + i * 0.2 : 0, ease: EASE }}
            />
          ))}
          <circle cx="232" cy="142" r="15" fill="#0F0D0B" />
          <path
            d="M232 135 V149 M225 142 H239"
            stroke="#FFF"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-obsidian px-4 py-2 text-[14px] font-semibold text-white">
          Within 5 km of your clinic
        </span>
      </Layer>

      <Layer on={s >= 2} className="flex-col gap-3">
        {ADS.map((ad, i) => (
          <Panel key={ad.name} className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-semibold text-obsidian">{ad.name}</span>
              <Tag tone={s === 3 ? 'green' : 'blue'}>
                {s === 3 ? `${ad.came} patients` : `${ad.asked} requests`}
              </Tag>
            </div>
            <div className="mt-3 grid grid-cols-3 text-[12px] text-subtle">
              {[
                ['Saw the ad', ad.seen, s >= 2],
                ['Asked', ad.asked, s >= 2],
                ['Visited', ad.came, s === 3],
              ].map(([label, n, on]) => (
                <span
                  key={String(label)}
                  className={cn('transition-opacity duration-700', !on && 'opacity-30')}
                >
                  {label}
                  <span
                    className={cn(
                      'block text-[20px] font-semibold leading-7 text-obsidian',
                      label === 'Visited' && on && 'text-emerald-700',
                    )}
                  >
                    <Count value={on ? Number(n) : 0} duration={1.5 + i * 0.3} />
                  </span>
                </span>
              ))}
            </div>
          </Panel>
        ))}
      </Layer>
    </>
  ),
};

export const STORIES: Record<ModuleSlug, Story> = {
  'ai-receptionist': receptionist,
  'smart-queue': queue,
  'whatsapp-automation': whatsapp,
  'patient-management': patients,
  'doctor-management': doctors,
  billing,
  inventory,
  'staff-management': staff,
  'multi-branch': branches,
  'business-analytics': analytics,
  'patient-acquisition': acquisition,
  marketing,
};

/** Motion fills most of each scene, so the picture is never left standing. */
export const SCENE_SECONDS = 2.4;
