# Document Ingestion & AI Knowledge Extraction System

The **Document Ingestion System** enables uploading and analyzing project documents (PDF, DOCX, TXT, MD, CSV) to extract requirements, tasks, decisions, and risks into Neon PostgreSQL while preserving exact provenance metadata.

---

## 1. Supported Formats & Architecture

| Format | Parsing Engine | Metadata Preserved | Page Info Display |
| :--- | :--- | :--- | :--- |
| **PDF** | `pdf-parse` | Document name, Page number, Section title, Upload date | `Page: <number>` |
| **DOC / DOCX** | Structured Tag Extractor | Document name, Heading, Paragraph, Upload date | `Page: Not available` |
| **TXT / MD** | Text Section Extractor | Document name, Section header, Line number | `Page: Not available` |
| **CSV** | Row Header Parser | Document name, Row headers, Values | `Page: Not available` |

---

## 2. Document Processing Pipeline

```text
UPLOAD FILE (Multer 25MB Limit)
   ↓
TEXT EXTRACTION (pdf-parse / text parser)
   ↓
PAGE & SECTION DETECTION
   ↓
AI KNOWLEDGE ANALYZER
   ↓
FACT / REQUIREMENT / TASK EXTRACTION
   ↓
CONTRADICTION CHECK (vs Verified Memory)
   ↓
USER REVIEW SCREEN
   ↓
SAVE TO NEON POSTGRESQL
```

---

## 3. Provenance Metadata Tagging

Every extracted knowledge item carries immutable provenance attributes:
- `source_document`: File name of the source document
- `page_number`: Exact page number or `null`
- `origin_type`: `AI_EXTRACTED` | `DOCUMENT_PARSER` | `MANUAL_INPUT` | `VOICE_COMMAND`
- `verification_status`: `CLIENT_CONFIRMED` | `INTERNALLY_VERIFIED` | `AI_EXTRACTED` | `UNVERIFIED`
- `confidence`: `HIGH` | `MEDIUM` | `LOW`
- `created_by`: User or AI Assistant
