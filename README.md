# HOST / IMP Control Desk

Search all sixteen direction-labelled control topics, filter by direction or an original reading scenario, select evidence, and export a Markdown worksheet with observations and questions the RFC leaves unanswered.

**[Open the utility](https://sreenivas-sadhu-prabhakara.github.io/rfc-0006-control-desk/)** · [Source](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0006-control-desk) · [RFC 6](https://www.rfc-editor.org/rfc/rfc6.txt) · [Official status](https://www.rfc-editor.org/info/rfc6) · [Errata](https://www.rfc-editor.org/errata/rfc6)

## Community benefit

Separate requests from reports in an early network discussion and turn the source into a clear troubleshooting worksheet. Intended audience: Internet-history readers, networking students and teachers making protocol reading exercises.

## Run and test

Serve this folder with `python3 -m http.server 8000`, then open http://localhost:8000.
No build step or runtime dependencies. ES modules require HTTP serving rather than opening index.html as a file.
Run `node --test` or `npm test` with Node 22 or later. Tests cover behavior, invalid inputs and boundary cases.
All calculations, previews and exports work offline after the page and modules load. There is no service worker; offline reload is not guaranteed. No input is sent or persisted, and there is no tracking.

## Source evidence and status

Paragraph beginning With respect to HOST-IMP communication: five-bit link and possible two-bit conversion indicator; HOST-to-IMP numbered items 1-9; IMP-to-HOST numbered items 1-7.

Official status: **UNKNOWN** (Legacy), not HISTORIC. This 1969 discussion is not a current Internet standard.
The complete cached text was read and its SHA-256 verified: `4b0f9cfe85c725af6c86eb1fa1fa1d8634146d2bbb9d2e45ab9958b28938fd14`.
Source format: txt. Reviewed 17 December 2026 (Asia/Kolkata).
The official errata search reported no matching records when reviewed. The header says 10 April 1969; the metadata gives April 1969. This site uses month/year.
The note gives no character tables or complete control format. It discusses two conversion bits as a possibility, not a finalized design.
Official JSON metadata lists no formal obsoleting or updating RFCs, so no successor is asserted.

## Original interpretation and limitations

Original archive and worksheet tool, not a working HOST/IMP protocol. Source list numbers are citations, not opcodes. Scenario filters and reading prompts are our teaching aids, not required message sequences or diagnoses. The source describes a five-bit link field, one conversion bit, and a possible two-bit alternative, but no bit order, actual control codes, timing, state machine or recovery procedure. The HOST list says RFNM; the IMP list says REFNM. We preserve that difference and do not infer a correction. User notes are labelled observations; selecting entries creates a reading worksheet, not a conformance result. Filters retain selected entries even when they are hidden.

## Example

Choose the “Unresponsive host” reading scenario. Select “Status Requested” under HOST → IMP, then select “Called HOST not Responding” under IMP → HOST. Add an observation and export the worksheet. Which item asks for information, and which reports an observation? Can this note tell you how long to wait? No timing is specified.

## Publication and contribution

Prepared for the daily runner to test and publish. Pages serves `main` at `/`; assets use relative paths and `.nojekyll` disables Jekyll. The source/Pages links above are intended publication destinations, not a claim of current deployment.
Report problems with a source section, expected behavior and a reproducible input. [PROMOTION.md](PROMOTION.md) contains prepared sharing copy and a teaching exercise; no messages are posted automatically.
`ci/test.yml` is an inactive optional Actions template. The current publisher cannot upload `.github/workflows` files. The daily runner enforces local tests before publication.
Original code is MIT licensed; referenced RFCs retain their own notices. Independent project, not affiliated with the IETF or RFC Editor.
