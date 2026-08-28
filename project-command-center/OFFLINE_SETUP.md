# Offline Setup & Initial Workspace Download Guide

The **Al Nawras Command Center** is engineered as an offline-first native iOS application. This document details the initial workspace download wizard and setup flow.

---

## 1. First-Launch Onboarding Wizard (`OnboardingWizardView.swift`)

When the application is installed and launched for the first time:

1. **Welcome Screen**: Explains that the entire project workspace (tasks, memories, doubts, decisions, meetings, handbook PDF, documents, and AI model) will be saved locally to enable 100% offline functionality.
2. **Package Selector & Storage Audit**: Displays total storage requirements (~1.8 GB) and device space available.
3. **Progress Dashboard**:
   - `✓ Project Data` (Tasks, Memories, Doubts, Decisions, Meetings)
   - `✓ Execution Handbook PDF` (18 pages)
   - `✓ Knowledge RAG Chunks`
   - `✓ Project Documents`
   - `✓ Offline AI Personal Model`
4. **Completion Action**: Clicking **Enter Command Center** opens the main tab interface with full offline capabilities active.
