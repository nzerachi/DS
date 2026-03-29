import React from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import Button from '../../components/Button';

// ─── Shared layout helpers ─────────────────────────────────────────────────────

const Row = ({ children, label }) => (
  <div style={{ marginBottom: '1.5rem' }}>
    {label && (
      <p style={{ fontFamily: 'monospace', fontSize: '0.7rem', color: 'var(--content-01)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
        {label}
      </p>
    )}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--gap-md)', alignItems: 'center' }}>
      {children}
    </div>
  </div>
);

const Page = ({ children }) => (
  <div style={{ background: 'var(--base-00)', minHeight: '100vh', padding: '2rem' }}>
    {children}
  </div>
);

const icon = <ArrowRight size={20} />;

const SUBSTYLE_MAP = {
  cta:   ['nebula', 'cosmic'],
  grey:  ['eclipse', 'onyx', 'echo'],
  alert: ['error', 'warning', 'success', 'info'],
};

// ─── Meta ─────────────────────────────────────────────────────────────────────

export default {
  title: 'Atoms / Button',
  component: Button,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    text: {
      control: 'text',
      description: 'Button label',
    },
    priority: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary'],
      description: 'Visual hierarchy level',
    },
    colorStyle: {
      control: 'select',
      options: ['cta', 'grey', 'alert'],
      description: 'Semantic style category',
    },
    // ── Substyle controls — only the relevant one shows based on colorStyle ──
    ctaSubstyle: {
      control: 'select',
      options: ['nebula', 'cosmic'],
      description: 'CTA substyle',
      if: { arg: 'colorStyle', eq: 'cta' },
    },
    greySubstyle: {
      control: 'select',
      options: ['eclipse', 'onyx', 'echo'],
      description: 'Grey substyle',
      if: { arg: 'colorStyle', eq: 'grey' },
    },
    alertSubstyle: {
      control: 'select',
      options: ['error', 'warning', 'success', 'info'],
      description: 'Alert substyle',
      if: { arg: 'colorStyle', eq: 'alert' },
    },
    size: {
      control: 'select',
      options: ['sm', 'base', 'lg', 'xl'],
      description: 'Button dimensions',
    },
    iconPlacement: {
      control: 'select',
      options: ['none', 'left', 'right', 'center'],
      description: '"center" renders an icon-only button',
    },
    status: {
      control: 'select',
      options: [undefined, 'default', 'hover', 'focus', 'active', 'disabled'],
      description: 'Force a state for inspection (Storybook only — unset = live CSS interactions)',
    },
    disabled: {
      control: 'boolean',
      description: 'Native HTML disabled — prevents interaction and applies 40% opacity',
    },
    theme: {
      control: 'select',
      options: [undefined, 'light', 'dark'],
      description: 'Override inherited theme (omit to inherit from parent)',
    },
    semantic: {
      control: 'select',
      options: [undefined, 'theme', 'inverse'],
      description: 'Override inherited semantic direction',
    },
    iconType: { table: { disable: true } },
    // Hide the raw substyle arg — resolved from the active substyle group above
    substyle: { table: { disable: true } },
  },
  args: {
    text: 'Button',
    priority: 'primary',
    colorStyle: 'cta',
    ctaSubstyle: 'nebula',
    greySubstyle: 'eclipse',
    alertSubstyle: 'error',
    size: 'base',
    iconPlacement: 'none',
    disabled: false,
    status: undefined,
    theme: undefined,
    semantic: undefined,
  },
};

// ─── Playground ───────────────────────────────────────────────────────────────

export const Playground = {
  args:{
    semantic:"theme"
  },
  name:'Playground',
  render:function Playground(args) {
    const substyle =
      args.colorStyle === 'cta'   ? args.ctaSubstyle   :
      args.colorStyle === 'grey'  ? args.greySubstyle  :
                                    args.alertSubstyle;
    const iconEl = args.iconPlacement !== 'none' ? <ArrowRight size={20} /> : null;
    return (
      <Page>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 4rem)' }}>
          <Button {...args} substyle={substyle} iconType={iconEl} />
        </div>
      </Page>
    );
  }
};

// ─── States ───────────────────────────────────────────────────────────────────

export const States = {
  name: 'States',
  parameters: { controls: { disable: true } },
  render: () => (
    <Page>
      <Row label="Primary — forced via data-status">
        <Button text="Default"  status="default" colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Hover"    status="hover"   colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Focus"    status="focus"   colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Active"   status="active"  colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Disabled" disabled         colorStyle="cta" substyle="nebula" priority="primary" />
      </Row>
      <Row label="Secondary — forced via data-status">
        <Button text="Default"  status="default" colorStyle="cta" substyle="nebula" priority="secondary" />
        <Button text="Hover"    status="hover"   colorStyle="cta" substyle="nebula" priority="secondary" />
        <Button text="Focus"    status="focus"   colorStyle="cta" substyle="nebula" priority="secondary" />
        <Button text="Active"   status="active"  colorStyle="cta" substyle="nebula" priority="secondary" />
        <Button text="Disabled" disabled         colorStyle="cta" substyle="nebula" priority="secondary" />
      </Row>
      <Row label="Tertiary — forced via data-status">
        <Button text="Default"  status="default" colorStyle="cta" substyle="nebula" priority="tertiary" />
        <Button text="Hover"    status="hover"   colorStyle="cta" substyle="nebula" priority="tertiary" />
        <Button text="Focus"    status="focus"   colorStyle="cta" substyle="nebula" priority="tertiary" />
        <Button text="Active"   status="active"  colorStyle="cta" substyle="nebula" priority="tertiary" />
        <Button text="Disabled" disabled         colorStyle="cta" substyle="nebula" priority="tertiary" />
      </Row>
      <Row label="Live CSS interactions — hover, focus, click me">
        <Button text="Primary"   colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Secondary" colorStyle="cta" substyle="nebula" priority="secondary" />
        <Button text="Tertiary"  colorStyle="cta" substyle="nebula" priority="tertiary" />
      </Row>
    </Page>
  ),
};

// ─── Interaction Ring ──────────────────────────────────────────────────────────
// Documents the two-layer box-shadow ring system on both light and dark surfaces.
//
// In Figma this is expressed as an "interaction wrapper" frame: a container with
// its own fill (the halo gap) and stroke (the outer ring). In CSS both layers are
// box-shadow on the button element itself — no extra DOM node required.
//
//   Hover  → halo fill only  (inner 4px spread, outer 0px)
//   Focus  → halo + ring     (inner 4px, outer 6px) — :focus-visible only,
//                              excludes mouse-click focus for cleaner visuals
//   Active → halo + ring + fill inversion
//
// The inner halo color is transparent at focus/active so the page background
// bleeds through — automatically readable on light and dark surfaces alike.

const label = (text) => (
  <p style={{
    fontFamily:    'monospace',
    fontSize:      '0.65rem',
    color:         'var(--content-03)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    margin:        '0 0 0.5rem',
  }}>
    {text}
  </p>
);

const Col = ({ children, heading }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
    {heading && label(heading)}
    {children}
  </div>
);

const StateRow = ({ stateLabel, priority, colorStyle = 'cta', substyle = 'nebula' }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
    {label(stateLabel)}
    <Button
      text={stateLabel}
      status={stateLabel === 'live' ? undefined : stateLabel}
      priority={priority}
      colorStyle={colorStyle}
      substyle={substyle}
    />
  </div>
);

export const InteractionRing = {
  name: 'Interaction Ring',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh' }}>

      {/* ── Light surface ──────────────────────────────────────────── */}
      <div data-theme="light" style={{ background: 'var(--base-00)', padding: '2.5rem' }}>
        {label('Light surface')}
        <div style={{ display: 'flex', gap: '3rem', marginTop: '1.5rem' }}>
          <Col heading="Primary">
            <StateRow stateLabel="default"  priority="primary" />
            <StateRow stateLabel="hover"    priority="primary" />
            <StateRow stateLabel="focus"    priority="primary" />
            <StateRow stateLabel="active"   priority="primary" />
            <StateRow stateLabel="disabled" priority="primary" />
          </Col>
          <Col heading="Secondary">
            <StateRow stateLabel="default"  priority="secondary" />
            <StateRow stateLabel="hover"    priority="secondary" />
            <StateRow stateLabel="focus"    priority="secondary" />
            <StateRow stateLabel="active"   priority="secondary" />
            <StateRow stateLabel="disabled" priority="secondary" />
          </Col>
          <Col heading="Tertiary">
            <StateRow stateLabel="default"  priority="tertiary" />
            <StateRow stateLabel="hover"    priority="tertiary" />
            <StateRow stateLabel="focus"    priority="tertiary" />
            <StateRow stateLabel="active"   priority="tertiary" />
            <StateRow stateLabel="disabled" priority="tertiary" />
          </Col>
        </div>

        <div style={{ marginTop: '2.5rem' }}>
          {label('Live — try hover, tab to focus, click')}
          <div style={{ display: 'flex', gap: 'var(--gap-md)', marginTop: '0.5rem' }}>
            <Button text="Primary"   colorStyle="cta" substyle="nebula" priority="primary" />
            <Button text="Secondary" colorStyle="cta" substyle="nebula" priority="secondary" />
            <Button text="Tertiary"  colorStyle="cta" substyle="nebula" priority="tertiary" />
          </div>
        </div>
      </div>

      {/* ── Dark surface ───────────────────────────────────────────── */}
      <div data-theme="dark" style={{ background: 'var(--base-00)', padding: '2.5rem' }}>
        {label('Dark surface')}
        <div style={{ display: 'flex', gap: '3rem', marginTop: '1.5rem' }}>
          <Col heading="Primary">
            <StateRow stateLabel="default"  priority="primary" />
            <StateRow stateLabel="hover"    priority="primary" />
            <StateRow stateLabel="focus"    priority="primary" />
            <StateRow stateLabel="active"   priority="primary" />
            <StateRow stateLabel="disabled" priority="primary" />
          </Col>
          <Col heading="Secondary">
            <StateRow stateLabel="default"  priority="secondary" />
            <StateRow stateLabel="hover"    priority="secondary" />
            <StateRow stateLabel="focus"    priority="secondary" />
            <StateRow stateLabel="active"   priority="secondary" />
            <StateRow stateLabel="disabled" priority="secondary" />
          </Col>
          <Col heading="Tertiary">
            <StateRow stateLabel="default"  priority="tertiary" />
            <StateRow stateLabel="hover"    priority="tertiary" />
            <StateRow stateLabel="focus"    priority="tertiary" />
            <StateRow stateLabel="active"   priority="tertiary" />
            <StateRow stateLabel="disabled" priority="tertiary" />
          </Col>
        </div>

        <div style={{ marginTop: '2.5rem' }}>
          {label('Live — try hover, tab to focus, click')}
          <div style={{ display: 'flex', gap: 'var(--gap-md)', marginTop: '0.5rem' }}>
            <Button text="Primary"   colorStyle="cta" substyle="nebula" priority="primary" />
            <Button text="Secondary" colorStyle="cta" substyle="nebula" priority="secondary" />
            <Button text="Tertiary"  colorStyle="cta" substyle="nebula" priority="tertiary" />
          </div>
        </div>
      </div>

    </div>
  ),
};

// ─── Priorities ───────────────────────────────────────────────────────────────

export const Priorities = {
  name: 'Priorities',
  parameters: { controls: { disable: true } },
  render: () => (
    <Page>
      <Row label="CTA / Nebula">
        <Button text="Primary"   priority="primary"   colorStyle="cta" substyle="nebula" />
        <Button text="Secondary" priority="secondary" colorStyle="cta" substyle="nebula" />
        <Button text="Tertiary"  priority="tertiary"  colorStyle="cta" substyle="nebula" />
      </Row>
      <Row label="Grey / Eclipse">
        <Button text="Primary"   priority="primary"   colorStyle="grey" substyle="eclipse" />
        <Button text="Secondary" priority="secondary" colorStyle="grey" substyle="eclipse" />
        <Button text="Tertiary"  priority="tertiary"  colorStyle="grey" substyle="eclipse" />
      </Row>
      <Row label="Alert / Error">
        <Button text="Primary"   priority="primary"   colorStyle="alert" substyle="error" />
        <Button text="Secondary" priority="secondary" colorStyle="alert" substyle="error" />
        <Button text="Tertiary"  priority="tertiary"  colorStyle="alert" substyle="error" />
      </Row>
    </Page>
  ),
};

// ─── Sizes ────────────────────────────────────────────────────────────────────

export const Sizes = {
  name: 'Sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <Page>
      <Row label="Primary">
        <Button text="Small"   size="sm"   colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Base"    size="base" colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Large"   size="lg"   colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="X-Large" size="xl"   colorStyle="cta" substyle="nebula" priority="primary" />
      </Row>
      <Row label="Secondary">
        <Button text="Small"   size="sm"   colorStyle="cta" substyle="nebula" priority="secondary" />
        <Button text="Base"    size="base" colorStyle="cta" substyle="nebula" priority="secondary" />
        <Button text="Large"   size="lg"   colorStyle="cta" substyle="nebula" priority="secondary" />
        <Button text="X-Large" size="xl"   colorStyle="cta" substyle="nebula" priority="secondary" />
      </Row>
      <Row label="Tertiary">
        <Button text="Small"   size="sm"   colorStyle="cta" substyle="nebula" priority="tertiary" />
        <Button text="Base"    size="base" colorStyle="cta" substyle="nebula" priority="tertiary" />
        <Button text="Large"   size="lg"   colorStyle="cta" substyle="nebula" priority="tertiary" />
        <Button text="X-Large" size="xl"   colorStyle="cta" substyle="nebula" priority="tertiary" />
      </Row>
    </Page>
  ),
};

// ─── Icons ────────────────────────────────────────────────────────────────────

export const Icons = {
  name: 'Icons',
  parameters: { controls: { disable: true } },
  render: () => (
    <Page>
      <Row label="Placements">
        <Button text="Icon Left"   iconPlacement="left"   iconType={icon} colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Icon Right"  iconPlacement="right"  iconType={icon} colorStyle="cta" substyle="nebula" priority="primary" />
        <Button                    iconPlacement="center" iconType={icon} colorStyle="cta" substyle="nebula" priority="primary" />
      </Row>
      <Row label="Sizes with icon">
        <Button text="Small"   size="sm"   iconPlacement="right" iconType={icon} colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Base"    size="base" iconPlacement="right" iconType={icon} colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Large"   size="lg"   iconPlacement="right" iconType={icon} colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="X-Large" size="xl"   iconPlacement="right" iconType={icon} colorStyle="cta" substyle="nebula" priority="primary" />
      </Row>
      <Row label="Icon-only sizes">
        <Button size="sm"   iconPlacement="center" iconType={icon} colorStyle="cta" substyle="nebula" priority="primary" />
        <Button size="base" iconPlacement="center" iconType={icon} colorStyle="cta" substyle="nebula" priority="primary" />
        <Button size="lg"   iconPlacement="center" iconType={icon} colorStyle="cta" substyle="nebula" priority="primary" />
        <Button size="xl"   iconPlacement="center" iconType={icon} colorStyle="cta" substyle="nebula" priority="primary" />
      </Row>
    </Page>
  ),
};

// ─── CTA ──────────────────────────────────────────────────────────────────────

export const CTA = {
  name: 'CTA',
  parameters: { controls: { disable: true } },
  render: () => (
    <Page>
      <Row label="Nebula — Primary / Secondary / Tertiary">
        <Button text="Primary"   priority="primary"   colorStyle="cta" substyle="nebula" />
        <Button text="Secondary" priority="secondary" colorStyle="cta" substyle="nebula" />
        <Button text="Tertiary"  priority="tertiary"  colorStyle="cta" substyle="nebula" />
      </Row>
      <Row label="Cosmic — Primary / Secondary / Tertiary">
        <Button text="Primary"   priority="primary"   colorStyle="cta" substyle="cosmic" />
        <Button text="Secondary" priority="secondary" colorStyle="cta" substyle="cosmic" />
        <Button text="Tertiary"  priority="tertiary"  colorStyle="cta" substyle="cosmic" />
      </Row>
      <Row label="Nebula — All states (Primary)">
        <Button text="Default"  status="default" colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Hover"    status="hover"   colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Focus"    status="focus"   colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Active"   status="active"  colorStyle="cta" substyle="nebula" priority="primary" />
        <Button text="Disabled" disabled         colorStyle="cta" substyle="nebula" priority="primary" />
      </Row>
      <Row label="Cosmic — All states (Primary)">
        <Button text="Default"  status="default" colorStyle="cta" substyle="cosmic" priority="primary" />
        <Button text="Hover"    status="hover"   colorStyle="cta" substyle="cosmic" priority="primary" />
        <Button text="Focus"    status="focus"   colorStyle="cta" substyle="cosmic" priority="primary" />
        <Button text="Active"   status="active"  colorStyle="cta" substyle="cosmic" priority="primary" />
        <Button text="Disabled" disabled         colorStyle="cta" substyle="cosmic" priority="primary" />
      </Row>
    </Page>
  ),
};

// ─── Grey ─────────────────────────────────────────────────────────────────────

export const Grey = {
  name: 'Grey',
  parameters: { controls: { disable: true } },
  render: () => (
    <Page>
      <Row label="Eclipse — Primary / Secondary / Tertiary">
        <Button text="Primary"   priority="primary"   colorStyle="grey" substyle="eclipse" />
        <Button text="Secondary" priority="secondary" colorStyle="grey" substyle="eclipse" />
        <Button text="Tertiary"  priority="tertiary"  colorStyle="grey" substyle="eclipse" />
      </Row>
      <Row label="Onyx — Primary / Secondary / Tertiary">
        <Button text="Primary"   priority="primary"   colorStyle="grey" substyle="onyx" />
        <Button text="Secondary" priority="secondary" colorStyle="grey" substyle="onyx" />
        <Button text="Tertiary"  priority="tertiary"  colorStyle="grey" substyle="onyx" />
      </Row>
      <Row label="Echo — Primary / Secondary / Tertiary">
        <Button text="Primary"   priority="primary"   colorStyle="grey" substyle="echo" />
        <Button text="Secondary" priority="secondary" colorStyle="grey" substyle="echo" />
        <Button text="Tertiary"  priority="tertiary"  colorStyle="grey" substyle="echo" />
      </Row>
      <Row label="Eclipse — All states (Primary)">
        <Button text="Default"  status="default" colorStyle="grey" substyle="eclipse" priority="primary" />
        <Button text="Hover"    status="hover"   colorStyle="grey" substyle="eclipse" priority="primary" />
        <Button text="Focus"    status="focus"   colorStyle="grey" substyle="eclipse" priority="primary" />
        <Button text="Active"   status="active"  colorStyle="grey" substyle="eclipse" priority="primary" />
        <Button text="Disabled" disabled         colorStyle="grey" substyle="eclipse" priority="primary" />
      </Row>
    </Page>
  ),
};

// ─── Alert ────────────────────────────────────────────────────────────────────

export const Alert = {
  name: 'Alert',
  parameters: { controls: { disable: true } },
  render: () => (
    <Page>
      <Row label="Error — Primary / Secondary / Tertiary">
        <Button text="Primary"   priority="primary"   colorStyle="alert" substyle="error" />
        <Button text="Secondary" priority="secondary" colorStyle="alert" substyle="error" />
        <Button text="Tertiary"  priority="tertiary"  colorStyle="alert" substyle="error" />
      </Row>
      <Row label="Warning — Primary / Secondary / Tertiary">
        <Button text="Primary"   priority="primary"   colorStyle="alert" substyle="warning" />
        <Button text="Secondary" priority="secondary" colorStyle="alert" substyle="warning" />
        <Button text="Tertiary"  priority="tertiary"  colorStyle="alert" substyle="warning" />
      </Row>
      <Row label="Success — Primary / Secondary / Tertiary">
        <Button text="Primary"   priority="primary"   colorStyle="alert" substyle="success" />
        <Button text="Secondary" priority="secondary" colorStyle="alert" substyle="success" />
        <Button text="Tertiary"  priority="tertiary"  colorStyle="alert" substyle="success" />
      </Row>
      <Row label="Info — Primary / Secondary / Tertiary">
        <Button text="Primary"   priority="primary"   colorStyle="alert" substyle="info" />
        <Button text="Secondary" priority="secondary" colorStyle="alert" substyle="info" />
        <Button text="Tertiary"  priority="tertiary"  colorStyle="alert" substyle="info" />
      </Row>
      <Row label="Error — All states (Primary)">
        <Button text="Default"  status="default" colorStyle="alert" substyle="error" priority="primary" />
        <Button text="Hover"    status="hover"   colorStyle="alert" substyle="error" priority="primary" />
        <Button text="Focus"    status="focus"   colorStyle="alert" substyle="error" priority="primary" />
        <Button text="Active"   status="active"  colorStyle="alert" substyle="error" priority="primary" />
        <Button text="Disabled" disabled         colorStyle="alert" substyle="error" priority="primary" />
      </Row>
    </Page>
  ),
};
