import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Section, SectionBody } from '../Section';
import { SectionHeader } from '../../SectionHeader';

describe('Section molecule', () => {
  it('renders section container and semantic children', () => {
    render(
      <Section data-testid="test-section">
        <SectionHeader title="Data Section" />
        <SectionBody data-testid="test-body">
          <p>Section content</p>
        </SectionBody>
      </Section>,
    );

    const section = screen.getByTestId('test-section');
    expect(section.tagName.toLowerCase()).toBe('section');
    expect(screen.getByText('Data Section')).toBeInTheDocument();
    expect(screen.getByText('Section content')).toBeInTheDocument();
  });

  it('supports compound subcomponents Section.Header and Section.Body', () => {
    render(
      <Section as="article" data-testid="compound-section" padding="sm">
        <Section.Header title="Compound Header" />
        <Section.Body padding="sm" paddingX="lg" paddingY="xs" data-testid="compound-body">
          <span>Body text</span>
        </Section.Body>
      </Section>,
    );

    const article = screen.getByTestId('compound-section');
    expect(article.tagName.toLowerCase()).toBe('article');
    expect(screen.getByText('Compound Header')).toBeInTheDocument();
    const body = screen.getByTestId('compound-body');
    expect(body).toBeInTheDocument();
  });
});
