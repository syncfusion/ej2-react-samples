# AI Sample Integration and Service Handling

## Overview

This specification describes repository-side integration for AI-enabled samples. Shared code creates visitor identity, sends prompts and attached files to a hosted service, processes responses, and handles cancellation and network errors.

Evidence is limited to shared AI service modules and AI-sample shell handling. Server behavior is not inspected.

## Goals

- Provide a consistent client request pattern for AI samples.
- Generate a visitor identifier from browser canvas characteristics.
- Send text and optional file context to hosted endpoints.
- Remove marker text from service responses.
- Surface token, cancellation, network, and HTTP failures.

## Input Sources

- Prompt and system-prompt values.
- Optional attached files.
- Optional abort controller.
- Hosted AI endpoint configuration.
- Browser canvas and cryptographic APIs.
- AI sample route and shell state.

## Exclusions

- Hosted server implementation is external.
- AI model selection and inference behavior are external.
- Token quotas and moderation policy are only partially visible in client handling.
- Component-specific response rendering is outside this specification.

## Components

- Canvas fingerprint function.
- Shared AI fetch wrappers.
- File text/base64 context reader.
- Request-body builders.
- AI-specific finalization variant.
- Token banner and AI notification toast.

## Workflow

```text
Prompt or file input
  -> generate visitor ID
  -> build request body
  -> call hosted endpoint
  -> inspect HTTP and JSON response
  -> normalize response
  -> return value or error fallback
```

## Processing Logic

- Fingerprinting creates a small hidden canvas and hashes its rendered data URL with SHA-256.
- Text files are read with `readAsText`.
- Image files are read with `readAsDataURL`.
- Binary files are summarized with a short text placeholder.
- Attached file context is prepended to the user prompt.
- Requests include visitor identity and messages or prompt fields.
- Successful responses remove the `END_INSERTION` marker.
- Some endpoints return plain text or model and usage metadata.

## Validation Rules

- Visitor ID creation failure prevents the shared assistive request.
- HTTP responses other than success reject with service error text when available.
- Abort errors return null or no response and are not logged as general failures.
- Token-limit messages may update a banner element.
- Failed fetches are distinguished from other errors where recognized.

## Output Structure

- Plain response strings for text-oriented clients.
- Objects containing `response`, `model`, and `usage` for metadata-aware clients.
- Banner or console feedback for known failures.
- `null` for abort cancellation.
- A general unavailable-response string for unreachable service calls.

## Dependencies

- Fetch and AbortController browser APIs.
- FileReader and Canvas APIs.
- Web Crypto SHA-256.
- Hosted AI service URL.
- Shared AI toast and notification UI.

## Error Handling

- Network failure can produce a local development warning.
- Token-limit errors update token banners when the matching DOM exists.
- HTTP errors use server-provided error text where available.
- JSON parsing may fall back to plain text.
- Unknown failures return an explicit service-unavailable response or log to console.
- Fingerprint cleanup removes the temporary canvas in the success path.

## Edge Cases

- An attached text file can be read asynchronously before the request.
- An attached image is included as base64 data.
- An unknown binary file is truncated to a short prompt context.
- An abort may occur after the request begins.
- A successful endpoint can return plain text instead of usage metadata.
- A missing token banner must not prevent response fallback.

## Evidence Boundaries

- Hosted endpoint behavior is external and not inspected.
- Canvas fingerprint uniqueness is not guaranteed beyond its implementation.
- Model parameters, moderation, and quotas are server responsibilities.
- Component rendering of AI responses is outside the shared service modules.

## Regression Considerations

- Verify text, image, and binary file categorization.
- Verify abort errors remain silent or return null.
- Verify HTTP and token-limit error branches.
- Verify temporary canvas elements are removed.
- Verify response marker removal does not alter other response text.
- Verify the shared service URL remains consistent across supported request wrappers.

## Success Criteria

- Valid prompts reach the hosted endpoint with an identified visitor.
- Attached text and image context are included according to file type.
- Service responses are normalized for repository consumers.
- Cancellation and known network errors follow consistent fallbacks.
- Server inference and token policy are not misrepresented as repository behavior.
