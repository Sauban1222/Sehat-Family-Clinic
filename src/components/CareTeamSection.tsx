import { ArrowRight, Droplet, Smile, Stethoscope } from 'lucide-react';
import { DEPARTMENTS, type DepartmentId } from '../data/clinicData';

interface CareTeamSectionProps {
  onAskDepartment: (deptId: DepartmentId) => void;
}

const DEPT_ICONS: Record<DepartmentId, typeof Stethoscope> = {
  general: Stethoscope,
  dental: Smile,
  skin: Droplet,
};

export default function CareTeamSection({
  onAskDepartment,
}: CareTeamSectionProps) {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="bg-white py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1260px] px-4 sm:px-8">
        <div className="grid gap-5 sm:gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-[1rem] font-semibold text-[#155EEF]">
              Care Team
              <span aria-hidden="true" className="mx-2 text-[#8EA2BF]">
                ·
              </span>
              <span className="font-medium text-[#4A5C75]">
                Placeholder Profiles
              </span>
            </p>
            <h2
              id="team-heading"
              className="mt-2 text-[clamp(1.85rem,5vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1A33]"
            >
              Dedicated Care Across Every Department
            </h2>
          </div>

          <p className="max-w-[52ch] text-[1.125rem] leading-[1.65] text-[#3B4E6B] lg:justify-self-end">
            These entries are honest placeholders awaiting verified clinic staff
            names, qualifications, and consultation hours. Message us to check
            who is available before visiting.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
          {DEPARTMENTS.map((dept) => {
            const Icon = DEPT_ICONS[dept.id];
            return (
              <article
                key={dept.id}
                className="flex h-full flex-col rounded-2xl border border-[#DCE6F5] bg-[#F8FAFE] p-5 transition-colors duration-150 hover:border-[#BFD5FF] hover:bg-white sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF5FF] text-[#155EEF]"
                >
                  <Icon className="h-6 w-6" />
                </span>

                <p className="mt-4 text-[0.95rem] font-semibold text-[#155EEF] sm:mt-5">
                  {dept.name}
                  <span aria-hidden="true" className="mx-1.5 text-[#9CB0CB]">
                    ·
                  </span>
                  <span className="font-medium text-[#4A5C75]">Placeholder</span>
                </p>

                <h3 className="mt-1 font-[family-name:var(--font-display)] text-[1.28rem] font-bold text-[#0B1A33]">
                  {dept.practitionerPlaceholder}
                </h3>

                <p className="mt-2.5 flex-grow text-[1.125rem] leading-[1.65] text-[#3B4E6B]">
                  {dept.practitionerBio}
                </p>

                <button
                  type="button"
                  onClick={() => onAskDepartment(dept.id)}
                  className="mt-5 inline-flex min-h-[48px] w-fit cursor-pointer items-center gap-2 rounded-lg pr-2 text-[1rem] font-semibold text-[#1353D8] transition-colors hover:text-[#0D3FA8] sm:mt-6"
                >
                  Ask Availability
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
