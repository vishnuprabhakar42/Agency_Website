'use client';
import { useState } from 'react';
import { Bell, Chart, Check, Dumbbell, Mobile, Scan } from './Icons';

/* Product screens for the gym page. All names and figures are sample data. */

const VISITS = [
  ['06:02', 'Rohan Mehta', 'Annual plan', 'ok', 'Come in'],
  ['06:05', 'Simran Kaur', 'Plan ends in 3 days', 'warn', 'Renew'],
  ['06:09', 'Aditya Rao', '₹1,500 due', 'warn', 'Collect'],
  ['06:14', 'Farhan Ali', 'Plan ended on Friday', 'stop', 'Stopped'],
  ['06:16', 'Nisha Verma', 'Personal training, 7 left', 'ok', 'Come in'],
];

function Bar({ name, value, max, note }) {
  return (
    <div className="gy-bar">
      <span>{name}</span>
      <i><b style={{ width: `${(value / max) * 100}%` }} /></i>
      <em>{note}</em>
    </div>
  );
}

export function OwnerScreen() {
  return (
    <div className="gy-screen">
      <div className="gy-top"><b>All branches</b><span>Today</span></div>
      <div className="gy-kpis">
        {[['612', 'active members'], ['214', 'visits today'], ['38', 'renewals this week'], ['47', 'open leads']].map(([v, k]) => (
          <div key={k}><b>{v}</b><span>{k}</span></div>
        ))}
      </div>
      <div className="gy-label">Members by branch</div>
      <Bar name="Main branch" value={286} max={300} note="286" />
      <Bar name="City centre" value={201} max={300} note="201" />
      <Bar name="Riverside" value={125} max={300} note="125" />
      <div className="gy-label">Needs you</div>
      <ul className="gy-need">
        <li><span className="gy-dot stop" />11 members have stopped coming</li>
        <li><span className="gy-dot warn" />2 discounts waiting for approval</li>
        <li><span className="gy-dot warn" />Whey 1 kg is low at Riverside</li>
      </ul>
    </div>
  );
}

function DeskScreen() {
  return (
    <div className="gy-screen">
      <div className="gy-top"><b>Front desk</b><span>43 in the gym now</span></div>
      <ul className="gy-rows">
        {VISITS.map(([t, n, d, s, a]) => (
          <li key={n}>
            <time>{t}</time>
            <div><b>{n}</b><span>{d}</span></div>
            <span className={`gy-tag ${s}`}>{a}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TrainerScreen() {
  return (
    <div className="gy-screen">
      <div className="gy-top"><b>Coach Vikram, today</b><span>5 sessions</span></div>
      <ul className="gy-rows">
        {[
          ['06:30', 'Nisha Verma', 'Lower body', 'ok', 'Member confirmed'],
          ['07:30', 'Karan Sethi', 'Push day', 'ok', 'Member confirmed'],
          ['17:00', 'Pooja Nair', 'Full body', 'warn', 'Waiting for member'],
          ['18:00', 'Dev Malik', 'Pull day', 'plain', 'Later today'],
        ].map(([t, n, d, s, a]) => (
          <li key={n}>
            <time>{t}</time>
            <div><b>{n}</b><span>{d}</span></div>
            <span className={`gy-tag ${s}`}>{a}</span>
          </li>
        ))}
      </ul>
      <div className="gy-label">Pay this month</div>
      <Bar name="Sessions" value={64} max={90} note="64 counted" />
      <Bar name="Packages" value={5} max={9} note="5 sold" />
    </div>
  );
}

function MemberScreen() {
  return (
    <div className="gy-phone">
      <div className="gy-top"><b>Push day</b><span>42 min</span></div>
      {[
        ['Bench press', ['60 × 10', '65 × 8', '70 × 6']],
        ['Shoulder press', ['22 × 12', '24 × 10', '24 × 9']],
        ['Triceps pushdown', ['30 × 15', '35 × 12']],
      ].map(([n, sets]) => (
        <div className="gy-ex" key={n}>
          <b>{n}</b>
          <div>{sets.map((s) => <span key={s}>{s}</span>)}</div>
        </div>
      ))}
      <div className="gy-label">This week</div>
      <div className="gy-week">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i} className={[0, 1, 3, 4].includes(i) ? 'on' : ''}>{d}</span>
        ))}
      </div>
      <div className="gy-tabbar" aria-hidden="true"><span className="on">Train</span><span>Food</span><span>Shop</span><span>Chat</span></div>
    </div>
  );
}

const ROLES = [
  {
    k: 'Owner', I: Chart, S: OwnerScreen, t: 'See how every branch is doing',
    p: 'Members, money, leads and team for any dates, compared with the period before. Anything that needs a decision is listed first.',
    b: ['Compare branches side by side', 'Approve discounts and refunds', 'Set a monthly target and follow it'],
  },
  {
    k: 'Front desk', I: Scan, S: DeskScreen, t: 'Know who is walking in',
    p: 'Each visit shows the plan, the dues and what to do next, so the renewal conversation happens while the member is standing there.',
    b: ['Check members in and out', 'Collect dues and renew on the spot', 'Sell plans, training and products on one bill'],
  },
  {
    k: 'Trainer', I: Dumbbell, S: TrainerScreen, t: 'Train clients, with fair pay',
    p: 'A session counts only after the member confirms it. Trainers and owners see the same number, so there is nothing to argue about at month end.',
    b: ['Give clients workout and food plans', 'Track sessions left in each package', 'Keep certificates and clients in one profile'],
  },
  {
    k: 'Member', I: Mobile, S: MemberScreen, t: 'The gym in their pocket',
    p: 'Members log every set, follow their trainer’s plan, pick up products from your store and talk to the gym from one app.',
    b: ['Log exercise, food, water and weight', 'See plan, bills and visits', 'Order from the gym store, collect at the desk'],
  },
];

export default function GymRoles() {
  const [i, setI] = useState(0);
  const r = ROLES[i];
  return (
    <div className="gy-roles">
      <div className="gy-switch" role="group" aria-label="Choose whose screen to see">
        {ROLES.map((x, k) => (
          <button key={x.k} type="button" aria-pressed={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}>
            <x.I size={17} /> {x.k}
          </button>
        ))}
      </div>
      <div className="gy-stage" key={r.k}>
        <div className="gy-copy">
          <h3>{r.t}</h3>
          <p>{r.p}</p>
          <ul className="tick-list">
            {r.b.map((x) => <li key={x}><Check size={18} />{x}</li>)}
          </ul>
          <div className="gy-sample"><Bell size={14} /> Sample data shown</div>
        </div>
        <div className="gy-view"><r.S /></div>
      </div>
    </div>
  );
}
