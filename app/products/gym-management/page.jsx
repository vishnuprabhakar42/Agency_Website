import Link from 'next/link';
import GymRoles from '@/components/GymRoles';
import GymClients from '@/components/GymClients';
import { CtaFinal, Faq, SectionHead } from '@/components/Blocks';
import { Arrow, Bag, Bell, Building, Chart, Check, Dumbbell, Megaphone, Mobile, Scan, Shield, Star, Target, Users, Wallet } from '@/components/Icons';

export const metadata = {
  title: 'Gym Management System: Go Unmanual',
  description:
    'Run your whole gym from one system: attendance, leads, Meta and WhatsApp, plans and billing, trainers, a store, a member app with exercise logs, and every branch. In use at Spartans Gym and Level Up Gym.',
};

// Grouped the way a gym works, not alphabetically.
const GROUPS = [
  {
    t: 'Bring members in',
    d: 'From the first enquiry to the first payment.',
    items: [
      [Target, 'Lead management', 'A board of every enquiry, calls taken one after another, a full call log and a score that shows its reasons.'],
      [Megaphone, 'Meta and WhatsApp', 'Facebook and Instagram leads land in the same list. Reply on WhatsApp from the lead’s own page.'],
      [Star, 'Referrals and points', 'Every member gets an invite link. They earn points only when the friend buys a plan and stays.'],
    ],
  },
  {
    t: 'Run the floor',
    d: 'What your team does from opening to closing.',
    items: [
      [Scan, 'Complete attendance', 'Check-in and check-out at the desk or by attendance machine, and a list of who has stopped coming.'],
      [Dumbbell, 'Trainer module', 'Trainer profiles, packages, workout and food plans, member-confirmed sessions and pay worked out for you.'],
      [Users, 'Staff and roles', 'Owner, manager, front desk, trainer and accounts each see only what their job needs.'],
    ],
  },
  {
    t: 'Keep the money straight',
    d: 'Every rupee has a bill and a name on it.',
    items: [
      [Wallet, 'Plans, renewals and billing', 'GST bills, part payments, freezes, upgrades and transfers. Dues and renewals show up before they are late.'],
      [Bag, 'In-house store', 'Products, sizes, flavours, coupons and stock for each branch. Members order in the app and collect at the desk.'],
      [Shield, 'Approvals and daily close', 'Big discounts and refunds wait for the owner. The cash is counted and matched every night.'],
    ],
  },
  {
    t: 'Keep members coming back',
    d: 'The part most gym software leaves out.',
    items: [
      [Mobile, 'Member app', 'Plan, bills, visits, store, notices and chat with the front desk or their trainer.'],
      [Chart, 'Exercise logs', 'Sets, weights, runs, food, water and body weight, for any day. Members choose who can see them.'],
      [Bell, 'Follow-ups that build themselves', 'Members who come less often than usual appear on today’s call list, and leave it when they return.'],
    ],
  },
];

const DAY = [
  ['05:30', 'Doors open', 'Check-ins start. The desk sees plan and dues for each person.'],
  ['09:30', 'Morning calls', 'Today’s list is ready: renewals, dues and members who went quiet.'],
  ['12:10', 'A new lead', 'Someone fills in your Instagram ad. It goes to whoever is working now.'],
  ['17:00', 'Personal training', 'The session is done. The member confirms it on their phone.'],
  ['19:20', 'Store sale', 'A tub of whey leaves the shelf. Stock and bill update together.'],
  ['22:30', 'Closing', 'Cash is counted and matched. The owner sees the day from home.'],
];

const QUESTIONS = [
  ['Who is about to leave?', 'Each member is compared with their own habit, so a drop from four days a week to one gets noticed early.'],
  ['Which leads turn into members?', 'See enquiries, calls and joinings by source, so ad money goes where members come from.'],
  ['Which branch needs help?', 'Members, visits, sales and dues for each branch, next to the period before.'],
  ['Are we going to hit the target?', 'Set a monthly target and see how far along you are on any day.'],
  ['Which trainers are doing well?', 'Clients, confirmed sessions and package sales for each trainer.'],
  ['What is selling in the store?', 'Sales and stock by product and branch, so you reorder before a shelf is empty.'],
];

const FAQ = [
  ['Does it work for one gym, or only for chains?', 'Both. A single gym uses the same system without seeing the branch tools. When you open a second location, you add it as a new branch and keep going.'],
  ['Can we bring our existing members with us?', 'Yes. Upload an Excel or CSV export from your current software. We match the columns, you compare the totals for active members, dues, training sessions and frozen plans, and nothing goes live until they agree.'],
  ['How do Meta and WhatsApp get connected?', 'We connect your gym’s own Facebook page and WhatsApp Business number while setting you up. Both need approval from Meta, and WhatsApp messages are charged by Meta directly to your account.'],
  ['Will it work with our attendance machine?', 'It is built for common fingerprint and face machines that can send data to a server. Tell us the make and model, and we will confirm it before you start. Checking in at the desk works from day one.'],
  ['Who can see what members write in their exercise log?', 'The member decides. Their own trainer can see it unless they switch that off, and gym managers can see it only if the member allows it.'],
];

export default function GymPage() {
  return (
    <>
      <section className="p-hero">
        <div className="hero-bg" style={{ background: 'radial-gradient(55% 60% at 88% 8%, rgba(200,243,29,.42), transparent 70%)' }} />
        <div className="hero-grid" />
        <div className="wrap" style={{ position: 'relative' }}>
          <div className="crumbs rv"><Link href="/">Home</Link> / <span>Products</span> / <span style={{ color: 'var(--ink)' }}>Gym Management</span></div>
          <div className="p-hero-split">
            <h1 className="display rv" style={{ '--d': '.06s' }}>
              Run the whole gym. Open the <span className="mark volt">next one.</span>
            </h1>
            <div>
              <p className="lede rv" style={{ '--d': '.12s', marginTop: 0 }}>
                Attendance, leads, plans, trainers, your store and an app for members, all in one system. It works the same with one
                branch or ten.
              </p>
              <div className="btn-row rv" style={{ '--d': '.18s' }}>
                <Link href="/contact?need=gym" className="btn btn-volt">Book a demo <Arrow size={16} className="arr" /></Link>
                <Link href="#modules" className="btn btn-ghost">See everything in it</Link>
              </div>
            </div>
          </div>
          <div className="rv" style={{ marginTop: 'clamp(44px,5vw,72px)' }}><GymRoles /></div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap"><GymClients /></div>
      </section>

      <section className="section dark spot noise">
        <div className="spot-glow" style={{ background: 'radial-gradient(closest-side, rgba(200,243,29,.16), transparent)', right: -300, top: -420 }} />
        <div className="wrap" style={{ position: 'relative' }}>
          <SectionHead
            eyebrow="One working day"
            tone="volt"
            title={<>From the first check‑in <span className="c-volt">to lights out.</span></>}
            lede="Nothing gets written in a register, copied into a sheet or sent to a group. Each step feeds the next one."
          />
          <ol className="gy-day">
            {DAY.map(([t, h, d], i) => (
              <li key={t} className="rv" style={{ '--d': `${0.05 * (i % 3)}s` }}>
                <time>{t}</time>
                <h3>{h}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="modules" style={{ scrollMarginTop: 60 }}>
        <div className="wrap">
          <SectionHead
            eyebrow="What’s inside"
            tone="volt"
            title={<>Everything a gym needs <span className="thin">to operate and to grow.</span></>}
          />
          <div className="gy-groups">
            {GROUPS.map((g) => (
              <div className="gy-group rv" key={g.t}>
                <div>
                  <h3 className="h3">{g.t}</h3>
                  <p className="muted" style={{ marginTop: 8 }}>{g.d}</p>
                </div>
                <div className="gy-mods">
                  {g.items.map(([I, t, d]) => (
                    <div key={t}>
                      <span className="feat-ico gy-ico"><I size={20} /></span>
                      <h4 className="h4">{t}</h4>
                      <p>{d}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section paper-2">
        <div className="wrap">
          <SectionHead
            title={<>How is the gym going, <span className="thin">and what should change?</span></>}
            lede="Six questions every owner asks. Each one has an answer on the screen, for any dates you choose."
          />
          <dl className="gy-qs">
            {QUESTIONS.map(([q, a], i) => (
              <div key={q} className="rv" style={{ '--d': `${0.04 * (i % 2)}s` }}>
                <dt>{q}</dt>
                <dd>{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="spot-grid" style={{ alignItems: 'center' }}>
            <div>
              <h2 className="h2 rv">Built for the second branch, <span className="thin">and the ones after it.</span></h2>
              <p className="lede rv" style={{ marginTop: 22 }}>
                Opening a new location should not mean new software, a new sheet and a new set of habits. Add the branch, assign the
                team and start selling.
              </p>
              <ul className="tick-list rv">
                <li><Check size={18} />Each branch has its own staff, stock, bills and limits</li>
                <li><Check size={18} />Staff see their own branch, owners see all of them</li>
                <li><Check size={18} />Members can move to another branch without starting over</li>
                <li><Check size={18} />Discount limits per branch, with owner approval above them</li>
              </ul>
            </div>
            <div className="gy-tree rv" style={{ '--d': '.08s' }} role="img" aria-label="One owner view above three branches, each with its own team, members, stock and bills">
              <div className="gy-root"><Building size={20} /> Owner view, all branches</div>
              <div className="gy-branches">
                {['Main branch', 'City centre', 'New branch'].map((b, i) => (
                  <div key={b} className={i === 2 ? 'new' : ''}>
                    <b>{b}</b>
                    {['Team', 'Members', 'Stock', 'Bills'].map((x) => <span key={x}>{x}</span>)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="s-head" style={{ alignItems: 'start' }}>
            <h2 className="h2 rv">Questions gym owners ask us.</h2>
            <div className="rv"><Faq items={FAQ} /></div>
          </div>
        </div>
      </section>

      <CtaFinal
        title={<>Run the gym,<br /><span className="ital c-volt">not the paperwork.</span></>}
        lede="See the system with your own plans, trainers and branches in a 30-minute demo."
      />
    </>
  );
}
