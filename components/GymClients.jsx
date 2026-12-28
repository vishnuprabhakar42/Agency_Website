import Link from 'next/link';
import { Arrow } from './Icons';

// Text names on purpose: swap in logo files from public/clients/ when the gyms send them.
export default function GymClients({ link }) {
  return (
    <div className="gy-clients rv">
      <p>
        <b>In daily use at two gyms.</b> They run their complete operations on it, including the in-house store.
      </p>
      <div className="gy-names">
        <span>Spartans Gym</span>
        <span>Level Up Gym</span>
      </div>
      {link && (
        <Link href={link} className="link-arrow">
          See the product <Arrow size={15} className="arr" />
        </Link>
      )}
    </div>
  );
}
