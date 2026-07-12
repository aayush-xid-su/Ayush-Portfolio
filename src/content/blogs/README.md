# How to Add New Blogs (Markdown Mode)

You can write blogs directly as standard Markdown (`.md`) files in this folder (`/src/content/blogs/`). **No TypeScript coding is required!**

## Instructions

1. Create a new file in this folder ending with `.md` (e.g., `my-new-post.md`).
2. At the top of your file, add a **Frontmatter** block between `---` lines with your blog's details:

```markdown
---
id: zero-trust-cloud
order: 0
title: Implementing Zero-Trust Architecture in Multi-Cloud Environments
publishedDate: JUNE 28, 2026
readTime: 5 min read
category: HARDENING
summary: A comprehensive look at securing identity and service-to-service communication across AWS and GCP.
---
```

3. Below the second `---`, simply type your article in standard Markdown!

### Supported Markdown Features:
- Headings (`### Subheading`)
- Code blocks (` ```go `, ` ```bash `, ` ```typescript `)
- Bullet points (`- Item 1`)
- Bold text (`**bold**`)

Once you save the `.md` file, the portfolio website automatically detects it and displays it on the blog feed!
