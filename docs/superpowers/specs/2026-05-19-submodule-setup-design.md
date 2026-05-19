# Submodule Setup for Monorepo

## Summary

将 `apps/design-landing-statue` 提取为独立 Git 仓库，以子模块形式挂载到 WebPortfolio monorepo 下。为后续多个作品集项目统一管理做准备。

## Final Structure

```
WebPortfolio/                  ← 根仓库 (MT-SUPER-POWER/WebPortfolio, public)
├── .gitmodules
├── package.json
├── pnpm-workspace.yaml
├── .gitignore
├── AGENTS.md / CLAUDE.md
├── docs/
└── apps/
    └── design-landing-statue  ← 子模块 (MT-SUPER-POWER/design-landing-statue, public)
```

## Steps

### Phase 1: Create submodule repo

1. 在 GitHub 创建 public repo: `MT-SUPER-POWER/design-landing-statue`
2. 在 `apps/design-landing-statue/` 内 `git init`，子仓库提交所有现有内容
3. 推送到 GitHub remote

### Phase 2: Wire submodule into monorepo

1. 从根仓库 index 中移除 `apps/design-landing-statue/` 实体文件（不删除磁盘文件）
2. `git submodule add https://github.com/MT-SUPER-POWER/design-landing-statue.git apps/design-landing-statue`
3. 根仓库提交 `.gitmodules`、子模块引用、monorepo 管理文件
4. 在 GitHub 创建 `MT-SUPER-POWER/WebPortfolio` 并推送

## Notes

- 子仓库保留自己的 `.gitignore`、`CLAUDE.md`、`AGENTS.md` 独立配置
- `pnpm-workspace.yaml` 中的 `apps/*` 通配符已兼容子模块路径
- monorepo 层面的 `package.json` scripts 保持不变
