import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';
import user from '../data/user';

describe('App Component', () => {
  it('renders user name in Home component', () => {
    render(<App />);
    const heading = screen.getByText(`${user.name} is a Web Developer from ${user.city}`);
    expect(heading).toBeInTheDocument();
  });

  it('renders About Me heading', () => {
    render(<App />);
    const aboutHeading = screen.getByText('About Me');
    expect(aboutHeading).toBeInTheDocument();
  });

  it('renders user bio', () => {
    render(<App />);
    const bio = screen.getByText(user.bio);
    expect(bio).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<App />);
    const homeLink = screen.getByText('Home');
    const aboutLink = screen.getByText('About');
    expect(homeLink).toBeInTheDocument();
    expect(aboutLink).toBeInTheDocument();
  });

  it('renders GitHub and LinkedIn links', () => {
    render(<App />);
    const githubLink = screen.getByText(user.links.github);
    const linkedinLink = screen.getByText(user.links.linkedin);
    expect(githubLink).toBeInTheDocument();
    expect(linkedinLink).toBeInTheDocument();
  });

  it('applies correct color to heading', () => {
    render(<App />);
    const heading = screen.getByText(`${user.name} is a Web Developer from ${user.city}`);
    expect(heading).toHaveStyle({ color: 'rgb(178, 34, 34)' });
  });
});