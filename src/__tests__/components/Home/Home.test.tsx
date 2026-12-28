import React from 'react';
import { render } from '@testing-library/react';
import Home from '../../../components/Home/Home';
import type { RuntimeConfig } from '../../../config/runtimeConfig';

describe('<Home />', () => {
  test('renders no buttons when no social env vars are set', () => {
    const { container } = render(<Home config={{} as RuntimeConfig} />);
    expect(container.querySelectorAll('a.button')).toHaveLength(0);
  });

  test('renders a Ko-fi button for KO_FI', () => {
    const config = { KO_FI: 'https://ko-fi.com/example' } as RuntimeConfig;

    const { container } = render(<Home config={config} />);
    const link = container.querySelector('a.button-kofi');

    expect(link?.getAttribute('href')).toBe('https://ko-fi.com/example');
    expect(link?.textContent).toContain('Ko-fi');
  });

  test('renders a Nano button for NANO', () => {
    const config = {
      NANO: 'nano:nano_1111111111111111111111111111111111111111111111111111hifc8npp',
    } as RuntimeConfig;

    const { container } = render(<Home config={config} />);
    const link = container.querySelector('a.button-nano');

    expect(link?.getAttribute('href')).toBe(config.NANO);
    expect(link?.textContent).toContain('Nano');
  });

  test('BUTTON_ORDER positions custom buttons alongside built-in buttons', () => {
    const config = {
      BUTTON_ORDER: 'JOIN,YOUTUBE,SUPPORT',
      YOUTUBE: 'https://youtube.com/example',
      CUSTOM_BUTTON_NAME: 'JOIN,SUPPORT',
      CUSTOM_BUTTON_TEXT: 'Join,Support',
      CUSTOM_BUTTON_URL: 'https://example.com/join,https://example.com/support',
      CUSTOM_BUTTON_COLOR: '#000000,#000000',
      CUSTOM_BUTTON_TEXT_COLOR: '#ffffff,#ffffff',
      CUSTOM_BUTTON_ALT_TEXT: 'Join,Support',
    } as RuntimeConfig;

    const { container } = render(<Home config={config} />);
    const hrefs = Array.from(container.querySelectorAll('a.button')).map(a =>
      a.getAttribute('href'),
    );

    expect(hrefs).toEqual([
      'https://example.com/join',
      'https://youtube.com/example',
      'https://example.com/support',
    ]);
  });
});
