import { skillGroups } from '../data/stack'
import { useUi } from '../i18n/useUi'

export default function Skills() {
  const { ui, language } = useUi()
  const isFil = language === 'fil'

  return (
    <section id="skills" className="scroll-mt-24 ponytail-sec">
      {/* Left Sticky Rail: 04 Stack */}
      <div className="ponytail-sh">
        <span className="no holo">04</span>
        <div>{ui.skills}</div>
        <div className="hidden lg:block mt-2 text-[10px] tracking-normal normal-case text-[color:var(--faint)]">
          6 Production Layers
        </div>
      </div>

      {/* Right Content Column with Vertical Blueprint Spine */}
      <div className="chep-sec-body space-y-7">
        <div>
          <h2 className="ponytail-h2 text-foreground">
            {isFil ? (
              <>
                Subok sa produksyon.
                <br />
                <em>Hindi lang sa tutorial.</em>
              </>
            ) : (
              <>
                Proven in production.
                <br />
                <em>Not just in tutorials.</em>
              </>
            )}
          </h2>
          <p className="mt-3 text-base text-[color:var(--soft)] max-w-[58ch]">
            {isFil
              ? 'Ang bawat tool sa listahang ito ay ginamit sa pagpapadala ng live cooperative billing, loan accounting, o public institutional systems.'
              : 'Every tool below has shipped inside a live cooperative billing platform, loan ledger, or institutional workflow system.'}
          </p>
        </div>

        {/* ponytail.dev Numbered Hairline Table */}
        <ol className="divide-y divide-border border-y border-border">
          {skillGroups.map((group, idx) => (
            <li
              key={group.label}
              className="py-4 grid grid-cols-1 md:grid-cols-[48px_200px_1fr] gap-2 md:gap-5 items-baseline"
            >
              <span className="font-mono text-xs text-[color:var(--faint)]">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <h3 className="font-mono text-sm font-bold text-foreground">
                {ui.skillGroups[group.label] ?? group.label}
              </h3>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[color:var(--soft)]">
                {group.skills.map((skill, sIdx) => (
                  <span key={skill}>
                    <span className="hover:text-foreground transition-colors">{skill}</span>
                    {sIdx < group.skills.length - 1 && (
                      <span className="ml-3 text-[color:var(--faint)]">·</span>
                    )}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
