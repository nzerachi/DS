import React from 'react';

export default {
  title: 'Tokens',
  parameters: { layout: 'fullscreen' },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

const Section = ({ title, children }) => (
  <div style={{ padding: '2rem', borderBottom: '1px solid var(--border-01)' }}>
    <h2 style={{ fontFamily: 'sans-serif', color: 'var(--content-01)', marginBottom: '1.5rem', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
      {title}
    </h2>
    {children}
  </div>
);

const TokenGrid = ({ children }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(10rem, 1fr))', gap: '0.75rem' }}>
    {children}
  </div>
);

const ColorSwatch = ({ name, variable }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
    <div style={{
      width: '100%', height: '3rem', borderRadius: '0.5rem',
      background: `var(${variable})`,
      border: '1px solid var(--border-01)',
    }} />
    <span style={{ fontFamily: 'monospace', fontSize: '0.6875rem', color: 'var(--content-02)' }}>{name}</span>
    <span style={{ fontFamily: 'monospace', fontSize: '0.625rem', color: 'var(--content-01)' }}>{variable}</span>
  </div>
);

const SpacingSwatch = ({ name, variable }) => {
  const [resolved, setResolved] = React.useState('');
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) {
      const val = getComputedStyle(ref.current).getPropertyValue(variable.replace('var(', '').replace(')', '').trim());
      setResolved(val.trim());
    }
  }, [variable]);
  return (
    <div ref={ref} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.375rem 0' }}>
      <div style={{
        height: '1rem', width: `var(${variable.replace('var(','').replace(')','')})`,
        maxWidth: '8rem', minWidth: '2px',
        background: 'var(--core-nebula)', borderRadius: '2px', flexShrink: 0,
      }} />
      <div>
        <div style={{ fontFamily: 'monospace', fontSize: '0.6875rem', color: 'var(--content-02)' }}>{name}</div>
        <div style={{ fontFamily: 'monospace', fontSize: '0.625rem', color: 'var(--content-01)' }}>{resolved}</div>
      </div>
    </div>
  );
};

const TypeSample = ({ label, variable, weight = 'Normal', family = 'Oswald, sans-serif' }) => (
  <div style={{ padding: '0.75rem 0', borderBottom: '1px solid var(--border-01)' }}>
    <div style={{
      fontFamily: family,
      fontSize: `var(${variable})`,
      fontWeight: weight === 'Normal' ? 400 : weight === 'Medium' ? 500 : weight === 'SemiBold' ? 600 : 300,
      color: 'var(--content-02)', lineHeight: 1.2,
    }}>
      Dev Launchers
    </div>
    <div style={{ fontFamily: 'monospace', fontSize: '0.625rem', color: 'var(--content-01)', marginTop: '0.25rem' }}>
      {label} · {variable}
    </div>
  </div>
);

// ─── STORY: Primitives ───────────────────────────────────────────────────────

const PALETTE_NAMES = ['eclipse','onyx','echo','neptune','uranus','jupiter','saturn','nebula','cosmic','info','success','warning','error'];

export const Primitives = () => (
  <div style={{ background: 'var(--base-00)', minHeight: '100vh' }}>
    {PALETTE_NAMES.map(palette => (
      <Section key={palette} title={`Primitive — ${palette}`}>
        <TokenGrid>
          {Array.from({ length: 11 }, (_, i) => {
            const n = String(i + 1).padStart(2, '0');
            const variable = `--color-${palette}-${n}`;
            return <ColorSwatch key={n} name={`${palette}-${n}`} variable={variable} />;
          })}
        </TokenGrid>
      </Section>
    ))}
    <Section title="Primitive — Transparent">
      <TokenGrid>
        {['light','dark','light-20','dark-20','light-40','dark-40'].map(v => (
          <ColorSwatch key={v} name={v} variable={`--color-transparent-${v}`} />
        ))}
      </TokenGrid>
    </Section>
  </div>
);

// ─── STORY: Theme ─────────────────────────────────────────────────────────────

export const Theme = () => (
  <div style={{ background: 'var(--base-00)', minHeight: '100vh' }}>
    <Section title="Theme — Eclipse">
      <TokenGrid>
        {Array.from({length:11},(_,i)=>{
          const n=String(i+1).padStart(2,'0');
          return <ColorSwatch key={n} name={`grey-eclipse-${n}`} variable={`--grey-eclipse-${n}`}/>;
        })}
      </TokenGrid>
    </Section>
    <Section title="Theme — Brand: Jupiter">
      <TokenGrid>
        {Array.from({length:11},(_,i)=>{
          const n=String(i+1).padStart(2,'0');
          return <ColorSwatch key={n} name={`brand-jupiter-${n}`} variable={`--brand-jupiter-${n}`}/>;
        })}
      </TokenGrid>
    </Section>
    <Section title="Theme — CTA: Nebula">
      <TokenGrid>
        {Array.from({length:11},(_,i)=>{
          const n=String(i+1).padStart(2,'0');
          return <ColorSwatch key={n} name={`cta-nebula-${n}`} variable={`--cta-nebula-${n}`}/>;
        })}
      </TokenGrid>
    </Section>
    <Section title="Theme — Alert: Error">
      <TokenGrid>
        {Array.from({length:11},(_,i)=>{
          const n=String(i+1).padStart(2,'0');
          return <ColorSwatch key={n} name={`alert-error-${n}`} variable={`--alert-error-${n}`}/>;
        })}
      </TokenGrid>
    </Section>
    <Section title="Core Accents">
      <TokenGrid>
        {['jupiter','saturn','neptune','uranus','cosmic','nebula'].map(c=>(
          <ColorSwatch key={c} name={`core-${c}`} variable={`--core-${c}`}/>
        ))}
      </TokenGrid>
    </Section>
  </div>
);
Theme.storyName = 'Theme';

// ─── STORY: Style Scale ──────────────────────────────────────────────────────

const StyleDemo = ({ style, subStyle, subAttr }) => (
  <div
    data-style={style}
    {...{ [`data-${subAttr}`]: subStyle }}
    style={{ background: 'var(--base-00)', padding: '1.5rem', borderRadius: '0.75rem', marginBottom: '1rem' }}
  >
    <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--content-01)', marginBottom: '0.75rem' }}>
      style={style} · {subAttr}={subStyle}
    </div>
    <TokenGrid>
      {['00','01','02','03','04','05','06','07','08','09','10','11','12'].map(n => (
        <ColorSwatch key={n} name={`-style-${n}`} variable={`---style-${n}`} />
      ))}
    </TokenGrid>
  </div>
);

export const StyleScales = () => (
  <div style={{ background: 'var(--base-00)', minHeight: '100vh', padding: '1rem' }}>
    <StyleDemo style="grey" subStyle="eclipse" subAttr="grey" />
    <StyleDemo style="grey" subStyle="onyx"    subAttr="grey" />
    <StyleDemo style="grey" subStyle="echo"    subAttr="grey" />
    <StyleDemo style="cta"  subStyle="nebula"  subAttr="cta"  />
    <StyleDemo style="cta"  subStyle="cosmic"  subAttr="cta"  />
    <StyleDemo style="brand" subStyle="jupiter" subAttr="brand" />
    <StyleDemo style="brand" subStyle="uranus"  subAttr="brand" />
    <StyleDemo style="brand" subStyle="neptune" subAttr="brand" />
    <StyleDemo style="brand" subStyle="saturn"  subAttr="brand" />
    <StyleDemo style="alert" subStyle="error"   subAttr="alert" />
    <StyleDemo style="alert" subStyle="warning" subAttr="alert" />
    <StyleDemo style="alert" subStyle="success" subAttr="alert" />
    <StyleDemo style="alert" subStyle="info"    subAttr="alert" />
  </div>
);
StyleScales.storyName = 'Style Scales';

// ─── STORY: Priority & Toggle ────────────────────────────────────────────────

const PRIORITY_TOKENS = [
  { name: 'base',         v: '--priority-base' },
  { name: 'surface',      v: '--priority-surface' },
  { name: 'border',       v: '--priority-border' },
  { name: 'content',      v: '--priority-content' },
  { name: 'ring-border',  v: '--priority-ring-border' },
  { name: 'ring-surface', v: '--priority-ring-surface' },
];

const TOGGLE_TOKENS = [
  { name: 'base',         v: '--toggle-base' },
  { name: 'surface',      v: '--toggle-surface' },
  { name: 'border',       v: '--toggle-border' },
  { name: 'content',      v: '--toggle-content' },
  { name: 'ring-border',  v: '--toggle-ring-border' },
  { name: 'ring-surface', v: '--toggle-ring-surface' },
];

const TokenSwatch = ({ name, v }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
    <div style={{
      width: '2.5rem', height: '1.375rem', borderRadius: '0.2rem',
      background: `var(${v})`, border: '1px solid var(--border-01)', flexShrink: 0,
    }} />
    <span style={{ fontFamily: 'monospace', fontSize: '0.6rem', color: 'var(--content-01)' }}>{name}</span>
  </div>
);

export const Priority = () => (
  <div style={{ background: 'var(--base-00)', minHeight: '100vh', padding: '1rem' }}>
    {['primary', 'secondary', 'tertiary'].map(priority => (
      <Section key={priority} title={`Priority — ${priority}`}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {['default', 'hover', 'focus', 'active', 'disabled'].map(status => (
            <div
              key={status}
              data-style="cta" data-cta="nebula"
              data-priority={priority} data-status={status}
              style={{ flex: '1 1 7rem', minWidth: '7rem' }}
            >
              <div style={{ fontFamily: 'monospace', fontSize: '0.625rem', color: 'var(--content-01)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{status}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {PRIORITY_TOKENS.map(t => <TokenSwatch key={t.name} name={t.name} v={t.v} />)}
              </div>
            </div>
          ))}
        </div>
      </Section>
    ))}
  </div>
);

export const Toggle = () => (
  <div style={{ background: 'var(--base-00)', minHeight: '100vh', padding: '1rem' }}>
    {['unselected', 'selected'].map(toggle => (
      <Section key={toggle} title={`Toggle — ${toggle}`}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {['default', 'hover', 'focus', 'active', 'disabled'].map(status => (
            <div
              key={status}
              data-style="cta" data-cta="nebula"
              data-toggle={toggle} data-status={status}
              style={{ flex: '1 1 7rem', minWidth: '7rem' }}
            >
              <div style={{ fontFamily: 'monospace', fontSize: '0.625rem', color: 'var(--content-01)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{status}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {TOGGLE_TOKENS.map(t => <TokenSwatch key={t.name} name={t.name} v={t.v} />)}
              </div>
            </div>
          ))}
        </div>
      </Section>
    ))}
  </div>
);

// ─── STORY: Semantic Tokens ──────────────────────────────────────────────────

const SEMANTIC_SCALES = ['base', 'surface', 'border', 'content'];
const SEMANTIC_LEVELS = ['00', '01', '02', '03', '04'];

export const SemanticTokens = () => (
  <div style={{ background: 'var(--base-00)', minHeight: '100vh' }}>

    {/* ── Theme ── */}
    <div data-style="grey" data-grey="eclipse" data-semantic="theme">
      {SEMANTIC_SCALES.map(scale => (
        <Section key={scale} title={`Semantic Theme — ${scale}`}>
          <TokenGrid>
            {SEMANTIC_LEVELS.map(n => (
              <ColorSwatch key={n} name={`${scale}-${n}`} variable={`--${scale}-${n}`} />
            ))}
          </TokenGrid>
        </Section>
      ))}
    </div>

    {/* ── Inverse ── */}
    <div data-style="grey" data-grey="eclipse" data-semantic="inverse">
      {SEMANTIC_SCALES.map(scale => (
        <Section key={scale} title={`Semantic Inverse — ${scale}`}>
          <TokenGrid>
            {SEMANTIC_LEVELS.map(n => (
              <ColorSwatch key={n} name={`${scale}-${n}`} variable={`--${scale}-${n}`} />
            ))}
          </TokenGrid>
        </Section>
      ))}
    </div>

    {/* ── Levels ── */}
    <div data-style="grey" data-grey="eclipse" data-semantic="theme">
      <Section title="Levels — Surface + Content">
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          {SEMANTIC_LEVELS.map(n => (
            <div key={n} data-level={n} style={{ flex: '1 1 8rem', minWidth: '8rem' }}>
              <div style={{ fontFamily: 'monospace', fontSize: '0.625rem', color: 'var(--content-01)', marginBottom: '0.5rem' }}>level-{n}</div>
              <ColorSwatch name="level-surface" variable="--level-surface" />
              <div style={{ marginTop: '0.375rem' }}>
                <ColorSwatch name="level-content" variable="--level-content" />
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>

  </div>
);
SemanticTokens.storyName = 'Semantic Tokens';

// ─── STORY: Spacing ──────────────────────────────────────────────────────────

export const Spacing = () => (
  <div style={{ background: 'var(--base-00)', minHeight: '100vh' }}>
    <Section title="Gap scale">
      {['0','2xs','xs','sm','md','lg','xl','2xl','3xl','4xl','5xl','6xl','7xl','8xl','9xl'].map(s => (
        <SpacingSwatch key={s} name={`gap-${s}`} variable={`--gap-${s}`} />
      ))}
    </Section>
    <Section title="Padding scale">
      {['none','3xs','2_3xs','2xs','xs','sm','base-sm','base','base-lg','md','md-lg','lg','xl','2xl','3xl','4xl','5xl','6xl','7xl','8xl'].map(s => (
        <SpacingSwatch key={s} name={`padding-${s}`} variable={`--padding-${s}`} />
      ))}
    </Section>
    <Section title="Border Width">
      {['none','2xs','xs','sm','sm-base','base','md-base','md','lg','xl','2xl','3xl'].map(s => (
        <SpacingSwatch key={s} name={`border-width-${s}`} variable={`--border-width-${s}`} />
      ))}
    </Section>
    <Section title="Border Radius">
      {['none','3xs','2xs','xs','sm','base','md','lg','xl','2xl','3xl'].map(s => (
        <SpacingSwatch key={s} name={`rounded-${s}`} variable={`--rounded-${s}`} />
      ))}
    </Section>
  </div>
);

// ─── STORY: Typography ───────────────────────────────────────────────────────

export const Typography = () => (
  <div style={{ background: 'var(--base-00)', minHeight: '100vh' }}>
    <Section title="Type scale — Oswald (laptop viewport)">
      {['3xs','2xs','xs','sm','base','lg','xl','2xl','3xl','4xl','5xl','6xl','7xl'].map(s => (
        <TypeSample key={s} label={s} variable={`--text-size-${s}`} />
      ))}
    </Section>
    <Section title="Type scale — Nunito Sans">
      {['sm','base','lg','xl','2xl'].map(s => (
        <TypeSample key={s} label={s} variable={`--text-size-${s}`} family="Nunito Sans, sans-serif" />
      ))}
    </Section>
    <Section title="Font weights — Oswald">
      {[
        { label: 'Light (300)',   weight: 300 },
        { label: 'Normal (400)',  weight: 400 },
        { label: 'Medium (500)',  weight: 500 },
        { label: 'SemiBold (600)',weight: 600 },
      ].map(({ label, weight }) => (
        <div key={label} style={{ padding: '0.5rem 0', fontFamily: 'Oswald, sans-serif', fontSize: '1.5rem', fontWeight: weight, color: 'var(--content-02)' }}>
          {label} — Dev Launchers Universal Design System
        </div>
      ))}
    </Section>
  </div>
);

// ─── STORY: Component Sizes ──────────────────────────────────────────────────

export const ComponentSizes = () => (
  <div data-style="cta" data-cta="nebula" style={{ background: 'var(--base-00)', minHeight: '100vh', padding: '2rem' }}>
    {['sm','base','lg','xl'].map(size => (
      <Section key={size} title={`Size — ${size}`}>
        <div data-size={size} style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Button */}
          <div
            data-priority="primary"
            data-status="default"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 'var(--gap-xs)',
              padding: 'var(--size-button-y) var(--size-button-x)',
              background: 'var(--priority-base)',
              border: 'var(--priority-border-width) solid var(--priority-border)',
              borderRadius: 'var(--rounded-base)',
              color: 'var(--priority-content)',
              fontFamily: 'Oswald, sans-serif',
              fontSize: 'var(--size-button-text)',
            }}
          >
            Button {size}
          </div>
          {/* Tag */}
          <div
            data-priority="secondary"
            data-status="default"
            style={{
              display: 'inline-flex', alignItems: 'center',
              padding: 'var(--size-tags-y) var(--size-tags-x)',
              background: 'var(--priority-base)',
              border: 'var(--priority-border-width) solid var(--priority-border)',
              borderRadius: 'var(--rounded-full)',
              color: 'var(--priority-content)',
              fontFamily: 'Oswald, sans-serif',
              fontSize: 'var(--size-tags-text)',
            }}
          >
            Tag {size}
          </div>
          {/* Avatar */}
          <div style={{
            width: 'var(--size-avatar)', height: 'var(--size-avatar)',
            borderRadius: '50%',
            background: 'var(--cta-nebula-06)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Oswald, sans-serif',
            fontSize: 'var(--size-avatar-initial)',
            color: 'var(--content-02)',
          }}>
            DL
          </div>
        </div>
      </Section>
    ))}
  </div>
);
ComponentSizes.storyName = 'Component Sizes';

// ─── STORY: All Tokens Reference ─────────────────────────────────────────────

export const AllTokensReference = () => {
  const categories = [
    {
      title: 'Number Scale',
      tokens: ['neg-8','neg-4','0','025','05','1','1_5','2','3','4','6','8','10','12','14','16','18','20','24','28','32','36','40','44','48','52','56','60','64','68','72','76','80','84','88','92','96','100','104','108','112','116','120','128','256','400','512'].map(n => ({ name: `num-${n}`, variable: `--num-${n}` })),
      type: 'spacing',
    },
    {
      title: 'Gap',
      tokens: ['0','2xs','xs','sm','md','lg','xl','2xl','3xl','4xl','5xl','6xl','7xl','8xl','9xl'].map(n => ({ name: `gap-${n}`, variable: `--gap-${n}` })),
      type: 'spacing',
    },
    {
      title: 'Padding',
      tokens: ['none','3xs','2_3xs','2xs','xs','sm','base-sm','base','base-lg','md','md-lg','lg','xl','2xl','3xl','4xl','5xl','6xl','7xl','8xl'].map(n => ({ name: `padding-${n}`, variable: `--padding-${n}` })),
      type: 'spacing',
    },
    {
      title: 'Border Width',
      tokens: ['none','2xs','xs','sm','sm-base','base','md-base','md','lg','xl','2xl','3xl'].map(n => ({ name: `border-width-${n}`, variable: `--border-width-${n}` })),
      type: 'spacing',
    },
    {
      title: 'Border Radius',
      tokens: ['none','3xs','2xs','xs','sm','base','md','lg','xl','2xl','3xl'].map(n => ({ name: `rounded-${n}`, variable: `--rounded-${n}` })),
      type: 'spacing',
    },
    {
      title: 'Core Accents',
      tokens: ['jupiter','saturn','neptune','uranus','cosmic','nebula'].map(n => ({ name: `core-${n}`, variable: `--core-${n}` })),
      type: 'color',
    },
  ];

  return (
    <div data-style="cta" data-cta="nebula" style={{ background: 'var(--base-00)', minHeight: '100vh' }}>
      {categories.map(cat => (
        <Section key={cat.title} title={cat.title}>
          {cat.type === 'color'
            ? <TokenGrid>{cat.tokens.map(t => <ColorSwatch key={t.name} name={t.name} variable={t.variable} />)}</TokenGrid>
            : <div>{cat.tokens.map(t => <SpacingSwatch key={t.name} name={t.name} variable={t.variable} />)}</div>
          }
        </Section>
      ))}
    </div>
  );
};
AllTokensReference.storyName = 'All Tokens Reference';
