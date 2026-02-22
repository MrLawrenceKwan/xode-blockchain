# Contributing to Xode Documentation

Thank you for your interest in improving Xode's documentation! This guide will help you make high-quality contributions.

## 🎯 Quick Start

1. Fork the repository
2. Clone your fork locally
3. Create a branch: `git checkout -b docs/your-improvement`
4. Make changes and test locally with `npm start`
5. Build to verify: `npm run build`
6. Submit a Pull Request

## 📋 Contribution Types

### Documentation Updates
- Fix typos, grammar, or formatting
- Update outdated information
- Improve clarity and readability
- Add missing details

### New Content
- Tutorials and guides
- Code examples
- Architecture diagrams
- API references

### Technical Improvements
- Better code samples
- Performance optimizations
- Accessibility enhancements
- SEO improvements

## ✍️ Writing Style

### Voice and Tone
- **Clear and concise**: Avoid unnecessary jargon
- **Helpful and friendly**: Write for developers of all levels
- **Accurate and precise**: Verify all technical details
- **Consistent**: Follow existing patterns

### Formatting Standards

#### Headings
```markdown
# Page Title (H1 - only one per page)
## Major Section (H2)
### Subsection (H3)
#### Minor Point (H4)
```

#### Code Blocks
Always specify the language:

```rust
// Rust example
#[ink::contract]
mod flipper {
    // ...
}
```

```bash
# Bash commands
npm install
npm start
```

#### Admonitions
Use admonitions to highlight important information:

```markdown
:::tip
This is helpful advice!
:::

:::warning
Be careful with this operation.
:::

:::info
Additional context or background.
:::

:::danger
Critical warning about breaking changes.
:::
```

#### Links
- Use descriptive link text: `[Polkadot documentation](https://docs.polkadot.com)`
- Not: `Click [here](https://example.com)`
- Internal links: `[Getting Started](../getting-started/overview.md)`

#### Tables
```markdown
| Feature | Description | Status |
|---------|-------------|--------|
| ink! | Wasm contracts | ✅ Live |
| EVM | Solidity support | 🚧 Planned |
```

## 📐 Frontmatter

Every page must include frontmatter:

```markdown
---
title: Page Title
sidebar_position: 1
description: Brief description for SEO and previews
---
```

## 🎨 Mermaid Diagrams

Use Mermaid for architecture diagrams:

```mermaid
graph TD
    A[Relay Chain] --> B[Parachain 3344]
    A --> C[Parachain 3417]
    B --> D[Collators]
    C --> E[Validators]
```

**Best Practices:**
- Keep diagrams simple and focused
- Use consistent styling
- Add labels for clarity
- Test rendering locally

## 🧪 Testing Your Changes

### Local Testing
```bash
# Install dependencies
npm install

# Start development server
npm start

# Build production version
npm run build

# Serve built site
npm run serve
```

### Pre-submission Checklist
- [ ] All links work correctly
- [ ] Code examples run without errors
- [ ] Mermaid diagrams render properly
- [ ] No spelling or grammar errors
- [ ] Frontmatter is complete
- [ ] Build completes successfully
- [ ] Content is accurate and up-to-date

## 🔍 Review Process

### What We Look For
1. **Accuracy**: Is the information correct?
2. **Completeness**: Does it cover the topic adequately?
3. **Clarity**: Is it easy to understand?
4. **Consistency**: Does it match our style?
5. **Quality**: Are examples working and well-explained?

### Response Times
- Small fixes (typos, links): 1-2 days
- Content updates: 3-5 days
- New pages: 5-7 days
- Major restructuring: 1-2 weeks

## 🚫 Common Mistakes

### ❌ Don't
- Copy content from other sources without attribution
- Include promotional material
- Add unverified information
- Break existing links
- Ignore build errors
- Use vague language like "easy" or "simply"

### ✅ Do
- Verify technical details
- Test all code examples
- Update related pages
- Check for broken links
- Follow the style guide
- Be specific and concrete

## 📚 Resources

### Docusaurus
- [Official Documentation](https://docusaurus.io/docs)
- [Markdown Features](https://docusaurus.io/docs/markdown-features)
- [Mermaid Diagrams](https://docusaurus.io/docs/markdown-features/diagrams)

### Substrate & Polkadot
- [Substrate Docs](https://docs.substrate.io/)
- [Polkadot Wiki](https://wiki.polkadot.network/)
- [ink! Documentation](https://use.ink/)

### Writing
- [Google Developer Style Guide](https://developers.google.com/style)
- [Microsoft Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/)

## 🏆 Recognition

Contributors will be:
- Listed in our contributors page
- Mentioned in release notes
- Eligible for community rewards
- Invited to special events

## 📧 Questions?

- **Documentation issues**: Open a GitHub issue
- **General questions**: Ask in Telegram
- **Development help**: Join our Discord
- **Email**: docs@xode.net

## 📜 Code of Conduct

We follow the [Contributor Covenant](https://www.contributor-covenant.org/). Please be:
- Respectful and inclusive
- Constructive in feedback
- Patient with newcomers
- Professional in communication

## 🎉 Thank You!

Every contribution, no matter how small, helps make Xode better for everyone. We appreciate your time and effort!

---

**Happy documenting! 📝**
