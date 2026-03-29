import React, { useState } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import Button from '../components/Button';

const icon = <ArrowRight size={20} />;

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--gap-md)', alignItems: 'center' }}>
    {children}
  </div>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ padding: '2rem', borderBottom: '1px solid var(--border-01)' }}>
    <h2 style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: 'var(--content-01)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
      {title}
    </h2>
    {children}
  </div>
);

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div
      data-theme={theme}
      style={{ background: 'var(--base-00)', minHeight: '100vh', fontFamily: 'sans-serif' }}
    >
      {/* Theme toggle */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '1rem 2rem', gap: 'var(--gap-sm)' }}>
        <Button
          text={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
          colorStyle="grey"
          substyle="eclipse"
          size="sm"
          onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
        />
      </div>

      <Section title="States — Primary / CTA / Nebula (forced via data-status)">
        <Row>
          <Button text="Default"  status="default" colorStyle="cta" substyle="nebula" />
          <Button text="Hover"    status="hover"   colorStyle="cta" substyle="nebula" />
          <Button text="Focus"    status="focus"   colorStyle="cta" substyle="nebula" />
          <Button text="Active"   status="active"  colorStyle="cta" substyle="nebula" />
          <Button text="Disabled" disabled         colorStyle="cta" substyle="nebula" />
        </Row>
      </Section>

      <Section title="States — live CSS interactions (hover/focus/click me)">
        <Row>
          <Button text="CTA Primary"    colorStyle="cta"   substyle="nebula"  priority="primary" />
          <Button text="Grey Secondary" colorStyle="grey"  substyle="eclipse" priority="secondary" />
          <Button text="Alert Tertiary" colorStyle="alert" substyle="error"   priority="tertiary" />
        </Row>
      </Section>

      <Section title="Priority — CTA / Nebula">
        <Row>
          <Button text="Primary"   priority="primary"   colorStyle="cta" substyle="nebula" />
          <Button text="Secondary" priority="secondary" colorStyle="cta" substyle="nebula" />
          <Button text="Tertiary"  priority="tertiary"  colorStyle="cta" substyle="nebula" />
        </Row>
      </Section>

      <Section title="Priority — CTA / Cosmic">
        <Row>
          <Button text="Primary"   priority="primary"   colorStyle="cta" substyle="cosmic" />
          <Button text="Secondary" priority="secondary" colorStyle="cta" substyle="cosmic" />
          <Button text="Tertiary"  priority="tertiary"  colorStyle="cta" substyle="cosmic" />
        </Row>
      </Section>

      <Section title="Priority — Grey / Eclipse">
        <Row>
          <Button text="Primary"   priority="primary"   colorStyle="grey" substyle="eclipse" />
          <Button text="Secondary" priority="secondary" colorStyle="grey" substyle="eclipse" />
          <Button text="Tertiary"  priority="tertiary"  colorStyle="grey" substyle="eclipse" />
        </Row>
      </Section>

      <Section title="Priority — Grey / Onyx">
        <Row>
          <Button text="Primary"   priority="primary"   colorStyle="grey" substyle="onyx" />
          <Button text="Secondary" priority="secondary" colorStyle="grey" substyle="onyx" />
          <Button text="Tertiary"  priority="tertiary"  colorStyle="grey" substyle="onyx" />
        </Row>
      </Section>

      <Section title="Priority — Grey / Echo">
        <Row>
          <Button text="Primary"   priority="primary"   colorStyle="grey" substyle="echo" />
          <Button text="Secondary" priority="secondary" colorStyle="grey" substyle="echo" />
          <Button text="Tertiary"  priority="tertiary"  colorStyle="grey" substyle="echo" />
        </Row>
      </Section>

      <Section title="Priority — Alert / Error">
        <Row>
          <Button text="Primary"   priority="primary"   colorStyle="alert" substyle="error" />
          <Button text="Secondary" priority="secondary" colorStyle="alert" substyle="error" />
          <Button text="Tertiary"  priority="tertiary"  colorStyle="alert" substyle="error" />
        </Row>
      </Section>

      <Section title="Priority — Alert / Warning">
        <Row>
          <Button text="Primary"   priority="primary"   colorStyle="alert" substyle="warning" />
          <Button text="Secondary" priority="secondary" colorStyle="alert" substyle="warning" />
          <Button text="Tertiary"  priority="tertiary"  colorStyle="alert" substyle="warning" />
        </Row>
      </Section>

      <Section title="Priority — Alert / Success">
        <Row>
          <Button text="Primary"   priority="primary"   colorStyle="alert" substyle="success" />
          <Button text="Secondary" priority="secondary" colorStyle="alert" substyle="success" />
          <Button text="Tertiary"  priority="tertiary"  colorStyle="alert" substyle="success" />
        </Row>
      </Section>

      <Section title="Priority — Alert / Info">
        <Row>
          <Button text="Primary"   priority="primary"   colorStyle="alert" substyle="info" />
          <Button text="Secondary" priority="secondary" colorStyle="alert" substyle="info" />
          <Button text="Tertiary"  priority="tertiary"  colorStyle="alert" substyle="info" />
        </Row>
      </Section>

      <Section title="Icon Placement — Right / Left / Center (icon-only)">
        <Row>
          <Button text="Icon Right"  iconPlacement="right"  iconType={icon} colorStyle="cta" substyle="nebula" />
          <Button text="Icon Left"   iconPlacement="left"   iconType={icon} colorStyle="cta" substyle="nebula" />
          <Button                    iconPlacement="center" iconType={icon} colorStyle="cta" substyle="nebula" />
        </Row>
      </Section>

      <Section title="Sizes — CTA / Nebula">
        <Row>
          <Button text="Small"  size="sm"   colorStyle="cta" substyle="nebula" />
          <Button text="Base"   size="base" colorStyle="cta" substyle="nebula" />
          <Button text="Large"  size="lg"   colorStyle="cta" substyle="nebula" />
          <Button text="XLarge" size="xl"   colorStyle="cta" substyle="nebula" />
        </Row>
      </Section>
    </div>
  );
}
