import { useId } from 'react';
import type { TeamMember } from '../data/hackathonData';
import { useInView } from './useInView';

/** An empty football jersey, seen from the back, on a hanger. Initials appear when there is no photo. */
function Jersey({ number, initials }: { number: number; initials?: string }) {
  return (
    <svg viewBox="0 0 200 222" className="block w-full" aria-hidden="true">
      {/* Hanger: the hook goes over the rail */}
      <path d="M100 40V24c0-5 9-6 9-14a9 9 0 0 0-18 0" fill="none" stroke="#C7E9A5" strokeWidth="3" strokeLinecap="round" />
      <path d="M52 58 100 38l48 20" fill="none" stroke="#C7E9A5" strokeWidth="5" strokeLinecap="round" />
      {/* Inside of the collar, seen through the neck opening */}
      <path d="M72 44c12 11 44 11 56 0l-5 14c-12 7-34 7-46 0z" fill="#1B3B1A" />
      {/* Sleeves, then the body */}
      <path d="M44 54 12 103l27 17 22-30zM156 54l32 49-27 17-22-30z" fill="#4B7F3A" />
      <path d="m12 103 27 17 5-8-27-17zM188 103l-27 17-5-8 27-17z" fill="#C7E9A5" />
      <path d="M72 43 44 54c4 14 7 30 7 50l-2 106c32 8 70 8 102 0l-2-106c0-20 3-36 7-50l-28-11c-10 15-46 15-56 0z" fill="#3B6F35" />
      <path d="M72 43c10 15 46 15 56 0l5 2c-10 20-56 20-66 0z" fill="#C7E9A5" />
      {/* Side panels, folds in the cloth, and a hem */}
      <path d="m51 104-2 106 12 2 1-96zM149 104l2 106-12 2-1-96z" fill="#8FCF6A" fillOpacity="0.55" />
      <path d="M66 74c6 30 4 84 0 134l10 2c2-50 0-100-10-136zM136 70c-9 34-10 90-7 141l9-1c-2-50 0-100-2-140z" fill="#0B1C0B" fillOpacity="0.2" />
      <path d="M92 66c-3 40-4 96-2 148h5c-2-50-2-104-3-148z" fill="#F3FBE6" fillOpacity="0.07" />
      <path d="M49 205c32 8 70 8 102 0" fill="none" stroke="#F3FBE6" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 3" />
      <g fill="#F3FBE6" textAnchor="middle" className="font-sans">
        {initials && (
          <text x="100" y="96" fontSize="21" fontWeight="700" letterSpacing="3">
            {initials}
          </text>
        )}
        <text x="100" y={initials ? 178 : 110} fontSize={initials ? 88 : 56} fontWeight="800">
          {number}
        </text>
      </g>
    </svg>
  );
}

/** Stitched cloth band, wrapped around the hanging rail */
function Armband() {
  const curve = useId();
  return (
    <svg viewBox="0 0 220 50" className="absolute top-0 left-1/2 z-10 w-[84%] max-w-60 -translate-x-1/2 drop-shadow-[0_4px_4px_rgba(5,14,5,0.55)]" aria-hidden="true">
      <path d="M6 5C70 14 150 14 214 5c4 10 4 22 0 32C150 47 70 47 6 37 2 27 2 15 6 5z" fill="#8FCF6A" />
      {/* The cloth turns away at both ends */}
      <path d="M6 5c8 1 14 2 20 3-3 10-3 22 0 32-6-1-12-2-20-3C2 27 2 15 6 5zM214 5c-8 1-14 2-20 3 3 10 3 22 0 32 6-1 12-2 20-3 4-10 4-22 0-32z" fill="#1B3B1A" fillOpacity="0.22" />
      <path d="M8 9.500C70 18 150 18 212 9.500M8 33C70 42.500 150 42.500 212 33" fill="none" stroke="#1B3B1A" strokeOpacity="0.75" strokeWidth="1.3" strokeDasharray="5 3" />
      <path id={curve} d="M8 25.500C70 34.500 150 34.500 212 25.500" fill="none" />
      <text className="font-sans" fill="#1B3B1A" fontSize="17" fontWeight="800" letterSpacing="1.2" textAnchor="middle">
        <textPath href={`#${curve}`} startOffset="50%">
          CAMPUS MANTRI
        </textPath>
      </text>
    </svg>
  );
}

/** Folded kit, for a shelf without links */
function FoldedKit() {
  return (
    <svg viewBox="0 0 120 44" className="mx-auto block w-3/5 max-w-28" aria-hidden="true">
      <path d="M8 30h104q5 0 5 7t-5 7H8q-5 0-5-7t5-7z" fill="#5B8F43" />
      <path d="M13 16h94q5 0 5 7t-5 7H13q-5 0-5-7t5-7z" fill="#C7E9A5" />
      <path d="M17 2h86q5 0 5 7t-5 7H17q-5 0-5-7t5-7z" fill="#3B6F35" />
      <path d="M17 9h87M13 23h95M8 37h105" stroke="#0B1C0B" strokeOpacity="0.35" strokeWidth="1.5" />
    </svg>
  );
}

const ICONS = {
  LinkedIn:
    'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.750h4V21H3zM9.500 9.750h3.800v1.550c.6-1 1.900-1.850 3.700-1.850 3.300 0 4 2.100 4 5V21h-4v-5.900c0-1.400-.3-2.400-1.700-2.400s-1.800 1-1.800 2.400V21h-4z',
  GitHub:
    'M12 2a10 10 0 0 0-3.160 19.490c.5.090.68-.22.68-.48v-1.700c-2.780.6-3.370-1.340-3.370-1.340-.45-1.150-1.110-1.460-1.110-1.460-.91-.62.07-.61.07-.61 1 .070 1.530 1.030 1.530 1.030.89 1.530 2.340 1.090 2.910.83.090-.65.350-1.090.630-1.340-2.220-.25-4.550-1.110-4.550-4.940 0-1.090.39-1.980 1.030-2.680-.1-.25-.45-1.270.1-2.650 0 0 .84-.27 2.750 1.020a9.560 9.560 0 0 1 5 0c1.910-1.290 2.750-1.020 2.750-1.020.55 1.380.2 2.400.1 2.650.64.7 1.030 1.590 1.030 2.680 0 3.840-2.340 4.690-4.570 4.930.36.31.68.92.68 1.850v2.750c0 .27.18.58.69.48A10 10 0 0 0 12 2z',
};

function ProfileLink({ site, name, href }: { site: keyof typeof ICONS; name: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on ${site}`}
      className="flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#E4F3D2] px-2 text-sm font-bold text-[#1B3B1A] shadow-[0_2px_0_#8FCF6A] transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3FBE6]"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
        <path d={ICONS[site]} />
      </svg>
      {site}
    </a>
  );
}

/** One open locker. The door is only decoration: without its animation the locker simply stands open. */
export function Locker({ member, number, mantri = false }: { member: TeamMember; number: number; mantri?: boolean }) {
  const [ref, seen] = useInView<HTMLLIElement>({ threshold: 0.2 });
  const { name, role, photo, linkedin, github } = member;
  const initials = name
    .split(' ')
    .map((word) => word[0])
    .join('');

  return (
    <li ref={ref} className={`locker flex ${mantri ? 'locker-mantri' : ''} ${seen ? 'locker-opens' : 'locker-shut'}`}>
      <div className="flex w-full flex-col rounded-t-lg rounded-b-sm bg-linear-to-b from-[#3B6F35] via-[#2E5D2C] to-[#1F4520] p-1.5 pt-2.5 shadow-[inset_0_1px_0_rgba(243,251,230,0.35),0_18px_28px_-10px_rgba(3,10,3,0.8)]">
        {/* Nameplate, screwed to the frame above the door */}
        <h3
          className={`mx-auto mb-2.5 flex w-[calc(100%-8px)] items-center justify-center rounded-[3px] bg-linear-to-b from-[#FBFDF8] to-[#C9D8BC] px-2 text-center leading-tight font-bold text-[#1B3B1A] shadow-[inset_0_-1px_0_rgba(27,59,26,0.35),0_1px_3px_rgba(5,14,5,0.6)] ${
            mantri ? 'min-h-10 text-lg' : 'min-h-9 text-[13px] sm:text-sm'
          }`}
        >
          {name}
        </h3>

        <div className="locker-inside relative flex flex-1 flex-col">
          <div className="locker-light pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative px-1 pt-2 sm:px-2">
            {/* Hanging rail */}
            <div className="absolute inset-x-0 top-[17px] h-2 bg-linear-to-b from-[#E4F3D2] via-[#8AA583] to-[#3A5638]" aria-hidden="true" />
            {mantri && <Armband />}
            <div className="relative">
              <div className={`jersey px-[2%] pt-1 ${photo ? 'pb-[36%]' : 'pb-3'}`}>
                <Jersey number={number} initials={photo ? undefined : initials} />
              </div>
              {photo && (
                <div className="locker-photo absolute right-[8%] bottom-2 w-[72%]">
                  <img
                    src={photo}
                    alt={`Photo of ${name}`}
                    width={600}
                    height={750}
                    loading="lazy"
                    className="aspect-[4/5] h-auto w-full rotate-[1.5deg] border-[5px] border-white bg-white object-cover shadow-[0_8px_14px_rgba(3,10,3,0.6)]"
                  />
                </div>
              )}
            </div>
          </div>

          <p className={`relative px-1 pb-3 text-center font-semibold text-[#F3FBE6] ${mantri ? 'text-lg' : 'text-[15px]'}`}>{role}</p>

          {/* Shelf */}
          <div className="relative mt-auto">
            <div className={`flex flex-col justify-end gap-2 px-2 pb-1 ${mantri ? '' : 'min-h-[104px]'}`}>
              {linkedin && <ProfileLink site="LinkedIn" name={name} href={linkedin} />}
              {github && <ProfileLink site="GitHub" name={name} href={github} />}
              {!linkedin && !github && <FoldedKit />}
            </div>
            <div className="h-2.5 bg-linear-to-b from-[#6FA05A] to-[#2E5D2C] shadow-[0_6px_8px_rgba(3,10,3,0.6)]" aria-hidden="true" />
            <div className="h-6" aria-hidden="true" />
          </div>

          <div className="locker-door" aria-hidden="true">
            <div className="locker-door-front">
              <span className="locker-vents" />
              <span className="font-sans text-6xl font-extrabold text-[#C7E9A5]">{number}</span>
              <span className="locker-vents" />
              <span className="absolute top-1/2 right-3 h-10 w-2 rounded-full bg-linear-to-r from-[#F3FBE6] to-[#8AA583] shadow-[0_2px_4px_rgba(3,10,3,0.6)]" />
            </div>
            <div className="locker-door-back" />
          </div>
        </div>
      </div>
    </li>
  );
}
