# Contributing to Monad Harmony

Thank you for your interest in contributing to Monad Harmony! This document provides guidelines for contributing to the project.

## Getting Started

### Prerequisites

- Node.js 18.17.0 or higher
- npm or yarn package manager
- Git

### Local Development Setup

1. Clone the repository:
```bash
git clone https://github.com/monad-labs/harmony-website.git
cd harmony-website
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp .env.example .env.local
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Development Workflow

### Branch Naming Convention

- `feature/feature-name` - New features
- `fix/bug-name` - Bug fixes  
- `docs/update-name` - Documentation updates
- `refactor/component-name` - Code refactoring
- `style/component-name` - Style-only changes

### Commit Convention

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Formatting, missing semicolons, etc.
- `refactor:` - Code refactoring
- `perf:` - Performance improvements
- `test:` - Adding tests
- `chore:` - Maintenance tasks

Example:
```
feat: add 3D watch animation component
fix: resolve mobile responsive issues
docs: update API documentation
```

## Code Standards

### TypeScript

- Use TypeScript for all new code
- Enable strict mode
- Provide proper type definitions
- Use meaningful variable and function names

### React Components

- Use functional components with hooks
- Implement proper prop types
- Use React.forwardRef when needed
- Follow the single responsibility principle

### Styling

- Use Tailwind CSS for styling
- Follow the design system defined in tailwind.config.js
- Use CSS-in-JS sparingly, prefer Tailwind utilities
- Ensure mobile-first responsive design

### Performance

- Optimize images and assets
- Use React.lazy() for code splitting
- Implement proper loading states
- Minimize bundle size

## 3D Components Guidelines

### Three.js Best Practices

- Use React Three Fiber for 3D components
- Implement proper cleanup in useEffect
- Optimize geometry and materials
- Use LOD (Level of Detail) when applicable
- Implement proper error boundaries

### Performance Optimization

- Use `useMemo` for expensive calculations
- Implement proper culling
- Optimize texture sizes
- Use instancing for repeated objects

## Testing

### Unit Tests

- Write tests for utility functions
- Test component rendering
- Mock external dependencies
- Aim for >80% code coverage

### E2E Tests

- Test critical user flows
- Test cross-browser compatibility
- Verify mobile responsiveness
- Test accessibility features

## Accessibility

- Follow WCAG 2.1 AA standards
- Use semantic HTML
- Provide proper ARIA labels
- Ensure keyboard navigation
- Test with screen readers
- Maintain sufficient color contrast

## Pull Request Process

1. **Create a feature branch** from `main`
2. **Make your changes** following the guidelines above
3. **Write tests** for new functionality
4. **Update documentation** if needed
5. **Run the test suite** to ensure all tests pass
6. **Create a pull request** with a clear title and description

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] E2E tests pass
- [ ] Manual testing completed

## Screenshots
If applicable, add screenshots

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] Tests added/updated
```

## Design System

### Colors

Follow the defined color palette in `tailwind.config.js`:
- Primary: Purple tones (Monad brand)
- Secondary: Neutral grays
- Accent: Complementary colors
- Semantic: Success, warning, error states

### Typography

- Display: Space Grotesk (headings)
- Body: Inter (content)
- Mono: JetBrains Mono (code)

### Spacing

Use the 8px grid system defined in Tailwind config.

### Components

- Follow the established component patterns
- Use the shared component library
- Maintain consistency across the application

## Questions and Support

- **Documentation**: Check the `/docs` folder
- **Issues**: Create a GitHub issue
- **Discussions**: Use GitHub Discussions
- **Discord**: Join our [Discord server](https://discord.gg/monad)

## License

By contributing to Monad Harmony, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in our:
- README.md contributors section
- Release notes
- Community spotlights

Thank you for helping make Monad Harmony better! 🟣