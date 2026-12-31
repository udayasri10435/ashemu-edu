# Achieve Your Goal – Ashemu

**Learn Today. Lead Tomorrow.**
Developed by Ashemu Studio for Sri Lankan G.C.E. O/L and A/L students.

[Open Ashemu on GitHub Pages](https://udayasri10435.github.io/ashemu-edu/) · [Deployment status](https://github.com/udayasri10435/ashemu-edu/actions/workflows/pages.yml)

## Run locally

Use Node.js 26, npm and a modern browser. From the repository root run

```sh
npm ci
npm run dev
```

Open the address printed by Vite. No service credentials are needed for guest study. Choose **Start Learning → O/L → Mathematics → Grade 10 → Linear equations** to try a lesson, a PDF and a timed quiz. The dashboard and planner are available to guests.

For a production preview run

```sh
npm run build
npm run preview
```

Serve `dist/` over HTTP on localhost or HTTPS on a deployed host. The default build uses relative assets. To reproduce a project site locally, use the same base for both commands. For example, in PowerShell run

```powershell
$env:BASE_PATH='/ashemu-edu/'
npm run build
npm run preview -- --host 127.0.0.1
```

Visit [the project preview](http://127.0.0.1:4173/ashemu-edu/) if Vite reports port 4173. Try refreshing [a nested lesson](http://127.0.0.1:4173/ashemu-edu/#/lesson/math-10). Hash routes keep deep links on the same static HTML file.

## What students can use

| Area | Guest access | With the learning service |
| --- | --- | --- |
| Courses and library | 12 O/L and 15 A/L subjects, 164 lessons including 110 English–Sinhala O/L units, 224 printable PDFs and Ministry links | Additional publications, updates and announcements |
| Practice | 164 five-minute quizzes, 6 bilingual grade reviews and 27 twenty-minute revision papers, saved answers, auto-marking and written self-assessment | Synced attempts and requests for staff marking |
| Dashboard | Profile, charts, recommendations, progress, badges, points and streaks on this device | Account progress and an optional board with generated aliases |
| Planner | Daily and weekly tasks, exam countdown, session timer and calendar reminders | Saved with the account |
| ASHEMU AI TUTOR | Prepared study help, including English and Sinhala for the 110 bilingual O/L units | English and Sinhala chat with an additional server-side AI configuration |
| Help | FAQs, local draft download or email draft with a configured public address | Student submissions go to the administrator inbox |
| Studio | Restricted | Editors maintain learning content. Administrators also manage access, mark written answers, view totals and resolve reports. |

Guest activity stays in the current browser. Clear guest data from the dashboard on shared computers. Signing in opens a separate profile. Import downloaded reminders into a calendar to receive alerts. Points use the best score per exam in retained history. Each timed study session counts up to 60 minutes.

The interface language switcher persists English, Sinhala or Tamil. Navigation, primary student controls and introductory copy use the dictionary in [src/i18n.ts](src/i18n.ts). Some explanatory text, staff tools, subject names and most revision materials remain in English. Subject and resource language are independent of the interface language.

## Content and review

The 110 bilingual O/L units in Mathematics, Science and History have 440 revision cards. Each lesson includes three recall prompts and one written question with a worked or sample answer. Choose **Review cards** on the subject page for a grade's written questions, or **Practise missed questions** after a quiz or grade review. Practice drafts and repeat selections are temporary. Only submitted quizzes and exams count towards marks.

The built-in activities are independent revision material. Outside the three bilingual O/L courses, each subject has one introductory topic per grade. The A/L catalogue covers Science, Commerce, Arts and Technology. Grades are study suggestions. Have Sri Lankan subject teachers check each topic, grade assignment, answer and translation against the [current NIE syllabuses](https://www.nie.lk/selesyll) before using them in a course. These materials supplement the textbooks and carry no government approval or certification.

- O/L reference points include the Ministry's [Grade 10 Mathematics](https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=842&lang=en) and [Science](https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=844&lang=en) resources.
- A/L references include NIE materials for [Physics](https://www.nie.lk/pdffiles/tg/AL_Syl%20Physics.pdf), [Economics](https://nie.lk/pdffiles/tg/eALSyl%20Econ.pdf), [Media Studies](https://nie.lk/pdffiles/tg/eALSyl%20Media.pdf) and [Science for Technology](https://www.nie.lk/pdffiles/tg/SFTGr12%2613SyllabusEng.pdf).
- [src/library.ts](src/library.ts) links to 36 third-party papers at the Ministry's [e-thaksalawa archive](https://e-thaksalawa.moe.gov.lk/lcms/course/view.php?id=872&lang=en). Files that include answers can also appear under marking schemes. Original Ministry PDFs remain on their host. Thirty links returned PDFs during automated checks. Verify the remaining six A/L files on the target network before launch. These are Physics 2024 in English and Sinhala, Chemistry 2020, Accounting 2020, Sinhala 2024 and History 2019. Use the source link if a browser blocks an embedded preview. Additional resources are available from the Department of Examinations [paper library](https://www.doenets.lk/pastpapers) and [evaluation reports](https://www.doenets.lk/evaluationreports).
- Edit [src/courses.ts](src/courses.ts), [src/practice.ts](src/practice.ts) or [src/ol](src/ol). Each bilingual chapter marks one recall term in square brackets per language per section. Keep each pair aligned. The unit order follows the Ministry of Education [e-thaksalawa](https://e-thaksalawa.moe.gov.lk/lcms/) course lists. Grade 10 and 11 have 32 and 25 Mathematics units, 20 and 15 Science units, and 10 and 8 History units. These independent revision summaries supplement the textbooks.
- Run `npm run handouts -- --ol` for the 110 bilingual notes or `npm run handouts` for all 164 notes, 27 model papers and 27 marking guides in `public/study/`. Check text and glyphs, then commit the updated PDFs. Use Chrome locally. The generator uses Playwright Chromium when `CI=true`.
- Run `npm run workbooks` to regenerate the six Grade 10 and Grade 11 workbooks after editing a written task or topic title. This uses Chrome for bilingual typesetting and Python 3.10+ with `reportlab` and `pypdf` for page layout. Set `PYTHON` if the interpreter is outside your path. Each workbook places the answers after the practice pages.
- Only publish files you have permission to distribute. Record the source and retain permission evidence. The [artwork notes](docs/artwork.md) describe the original illustrations.

Practice exams ship their questions and answer keys to the browser. Timing uses the device clock and continues while a draft is closed. Use these exams for revision only. Short answers match normalized alternatives separated by `|`. Structured and essay responses receive up to three marks each. A student can request staff review after saving written work. An administrator marks it in Studio. Reload the account to see returned feedback.

## Architecture

React, TypeScript, Tailwind CSS, Lucide and Framer Motion run in a Vite static build. [src/main.tsx](src/main.tsx) defines routes. [src/store.tsx](src/store.tsx) manages progress, queued saves and content overrides. [src/core.ts](src/core.ts) shares scoring and progress logic with the backend. Local artwork and fonts are bundled. The production content security policy is generated in [vite.config.ts](vite.config.ts).

GitHub Pages serves only `dist/`. A separate Supabase Edge Function handles JSON requests for Auth, PostgreSQL, Storage and optional OpenAI access. Browsers receive only the endpoint URL, optional public support address and their own session tokens. There is no need to set a Supabase key in Vite.

## Connect Supabase

Use a dedicated Supabase project for each environment. Run `npm ci` in the repository root to install the pinned [Supabase CLI](https://supabase.com/docs/guides/functions/deploy). Keep the production project reference and server credentials out of frontend development environments.

Students register at `/#/register` with a generated student ID and a password of at least 12 characters. Save both to sign in on another device. The dashboard also shows the ID. These accounts have no email recovery. Supabase stores the ID as an internal username under the reserved `students.ashemu.invalid` domain. The gateway never confirms a personal email through this flow.

1. Sign in with `npx supabase login` and identify the intended project with `npx supabase projects list`. Before offering email registration at `/#/register?method=email`, configure [custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp) in Supabase Auth and verify the sender. The default mail service restricts delivery to project team addresses.
2. Copy [supabase/.env.example](supabase/.env.example) to `supabase/.env.local` if that private file does not exist. The bundled addresses target this Pages deployment. When hosting elsewhere, set `SITE_ORIGIN` to the browser origin only and `SITE_URL` to the full HTTPS site address with its trailing slash. The gateway accepts one origin per environment.
3. Leave the OpenAI key blank to preserve the current hosted tutor settings. New projects will use the study cards. Supabase [injects project secrets](https://supabase.com/docs/guides/functions/secrets) into the function. Never commit credentials or include them in a `VITE_` value.
4. Substitute the dedicated project reference for `PROJECT_REF`. Run the first command and review the proposed Auth settings and [database migration](supabase/migrations/202612280001_learning.sql). The second command applies the changes to the specified project, sets the function secrets and deploys the learning gateway. It enables password sign-up, requires email confirmation, sets the minimum password length to 12 and sets the Auth site and redirect addresses to `SITE_URL`.

```sh
npm run backend:plan -- PROJECT_REF
npm run backend:deploy -- PROJECT_REF
```

5. After the deployment checks pass, set the printed public `VITE_API_URL` under **GitHub Actions → Variables** and run the Pages workflow on `main`. The check covers CORS, the database catalogue and anonymous access restrictions. It sends no student data to the tutor. For development, use a separate backend and copy [.env.example](.env.example) to `.env.local` in the **repository root**. Set the development gateway and optional public support address there and restart Vite. A blank gateway selects guest mode.
6. For the first administrator, register at `/#/register?method=email`, verify the staff email and sign in once. Find the verified user's UUID under Supabase Auth. In the project's SQL editor replace `USER_UUID` below. Confirm that one row with the intended ID is returned.

```sql
update public.accounts a
set role = 'admin'
from auth.users u
where a.id = u.id and u.email_confirmed_at is not null
  and u.email not like '%@students.ashemu.invalid'
  and a.id = 'USER_UUID'::uuid
returning a.id, a.role;
```

7. Sign in again and open **Studio** in the footer. Use the account list to assign additional editors or administrators and suspend accounts. The browser cannot promote its own user. New accounts default to student. Editors can publish subjects, lessons, exams, papers and announcements. Changes to built-in records override their defaults. Removing an override restores the bundled version. Review publications immediately in a separate guest window.

Reapply migrations and redeploy the function when changing shared schemas, course data or gateway code. GitHub Actions only deploys the frontend.

## Enable Google sign-in

The login and registration forms check the hosted Supabase Google provider when opened or refocused. Both use the existing student account and progress service. A student ID has no matching Google email and stays a separate account. Students with an ID should keep using that ID for their saved work.

1. In the education project's [Google Auth Platform](https://console.cloud.google.com/auth/clients), configure the app and its audience. Create a **Web application** OAuth client. For this Pages deployment the JavaScript origin is `https://udayasri10435.github.io`. Use the exact Supabase callback `https://PROJECT_REF.supabase.co/auth/v1/callback` for the authorized redirect URI, replacing `PROJECT_REF` with the project's reference.
2. In Supabase **Authentication → Sign In / Providers → Google**, enable Google and save the client ID and client secret privately. Keep the secret out of Git, GitHub Pages, Vite and the learning function. Verify the Supabase site URL and redirect allowlist contain the full Pages base URL ending in `/ashemu-edu/`. See [Supabase's Google setup guide](https://supabase.com/docs/guides/auth/social-sign-in/auth-google).
3. Deploy the updated learning function and Pages build once. The browser derives the Auth endpoint from the gateway origin, so a custom reverse proxy must also serve Supabase Auth at `/auth/v1/`. Setting up Google later requires no rebuild. Follow [Google's audience settings](https://console.cloud.google.com/auth/audience) to make the app available to the intended students.
4. Test **Continue with Google** on `#/login` or `#/register` in the same tab. Verify the dashboard, save progress, sign out and return with the same Google account. Also cancel once and verify that password login still works. The [PKCE flow](https://supabase.com/docs/guides/auth/sessions/pkce-flow) keeps a temporary verifier in tab storage and the gateway returns only the ASHEMU session.

The localized button uses Google's [official light theme asset](https://developers.google.com/identity/branding-guidelines).

## Enable live tutoring

Review the [OpenAI guidance for serving minors](https://developers.openai.com/api/docs/guides/safety-checks/under-18-api-guidance) and [data controls](https://developers.openai.com/api/docs/guides/your-data) before enabling AI. Establish a process for student consent, supervision, incident response and requests to remove data. Do not process personal information for children under 13 or the applicable digital consent age without the required zero data retention configuration. The application does not verify age. Leave remote tutoring disabled if the deployment cannot meet those requirements.

Set `OPENAI_API_KEY` and `OPENAI_MODEL` only in the backend secret file. The example selects [GPT-5.4 mini](https://developers.openai.com/api/docs/models/gpt-5.4-mini). Check that the project has API billing, spending alerts and access to the selected [Responses API](https://developers.openai.com/api/docs/quickstart) model and `omni-moderation-latest`. Run `npm run backend:deploy -- PROJECT_REF` again. To disable chat, remove the two OpenAI secrets from Supabase and reload the student session. Removing a local key alone leaves the hosted configuration unchanged.

The gateway requires a verified active account. It sends the grade, subject, selected lesson context and up to eight recent messages, along with a hashed safety identifier. It checks common contact details, moderates input and output and requests `store: false`. This setting alone does not guarantee zero retention. Filters can miss sensitive details and generated answers can be wrong. Remind students to keep personal information out of questions, check answers with a teacher and report concerns via Help. Each user is limited to six tutor requests per minute and 35 per 24-hour window.

## Privacy and operations

- [supabase/config.toml](supabase/config.toml) sets `verify_jwt = false` for the mixed public and authenticated gateway. Public requests cover sign-up, login, refresh, catalogue and published files. [handler.ts](supabase/functions/learning/handler.ts) calls Auth to validate bearer tokens on protected requests and checks the account's role and suspension status. CORS restricts browser origins. Row level security and revoked grants prevent direct client table access. Keep service credentials confined to the function.
- Use a dedicated frontend origin for student accounts. Pages projects on the same origin share browser storage. Access and refresh tokens use session storage. Sign out on shared devices. Avoid logging request bodies, credentials, signed links or chat. Review the proxy's trusted forwarded IP header before relying on network rate limits. Quotas use hashed keys and database transactions.
- Accounts store a display name, study preferences, tasks, session records, drafts, the latest 60 attempts and up to 40 chat messages. The leaderboard defaults to private. Review submissions are stored separately. Clear chat to remove history from current progress. Resolving a support report deletes its database row. Deleting the Auth user cascades to account, support and review rows. Define backup retention and deletion procedures before enrolling students.
- The private `ashemu-papers` bucket allows PDFs up to 4 MiB. Only authorized staff can upload. Published documents are public to readers through signed links that expire after ten minutes. The validator checks size, PDF structure and selected active content markers. Scan and inspect every file before publishing. Treat signed links as shareable and never publish student records.
- Use a monitored support address, a clear student privacy notice and a response process for safeguarding concerns. Restrict staff access, review account roles regularly, configure backups and test restoration. Keep project credentials out of screenshots, test fixtures, repository variables and public bundles.

## Deploy on GitHub Pages

1. Create a GitHub repository with `main` as its default branch. Enable Actions. Under **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**. See [GitHub's publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
2. For connected mode, set the public `VITE_API_URL` and optional `VITE_CONTACT_EMAIL` under **Settings → Secrets and variables → Actions → Variables**. Leaving both blank publishes guest mode. Do not add provider secrets.
3. For an existing local commit with no remote, replace the owner and repository placeholders and push.

```sh
git remote add origin https://github.com/OWNER/REPOSITORY.git
git push -u origin main
```

4. [The workflow](.github/workflows/pages.yml) runs on pushes to `main` and supports manual runs. It installs locked dependencies, type-checks the Edge Function, runs automated tests, reads the Pages base path, builds and uploads only `dist/`. The deployment job uses the `github-pages` environment. Re-run the workflow on `main` after editing variables or enabling Pages.
5. Open the deployed URL from the workflow. Check HTTPS, refresh a lesson route, open a PDF and verify navigation on a phone. Update the backend origin and Auth redirects if the hostname or project path changes.

## Verification

```sh
npm run check:edge
npm test
npm run test:e2e
npm run build
npm audit
```

Local browser tests use installed Chrome and ports 4198 and 4199. CI installs Chromium with `npx playwright install --with-deps chromium`. The tests use a production build under `/ashemu-edu/` and a second frontend with intercepted gateway requests. Node tests exercise the real gateway with provider fixtures, SQL in PGlite with stand-in Auth and Storage tables, assessment integrity and PDF parsing. They use no live student data or API credits.

Before a public launch, run these checks in a staging project.

- Verify confirmation emails, sign-in, refresh, sign-out and suspension. Check two accounts for isolation and test a conflicting update from two tabs.
- Publish and remove an original PDF as an editor. Test preview, download and expiration. Check that a student cannot publish and an editor cannot manage users.
- Submit a written answer, request marking, grade as an administrator and confirm feedback after student reload. Check a support report end to end.
- Test English and Sinhala tutoring with ordinary school questions, unavailable provider handling, clearing history and report delivery. Check the opt-in leaderboard with test accounts.
- Check Ministry links, mobile widths, keyboard focus, Sinhala and Tamil glyphs, production subpath routing and the deployed site using real devices. Remove test accounts and publications after testing.

If a connected site opens in guest mode, check the build variables and rebuild. To repeat the public gateway checks, set the shell variables `SITE_URL` and `VITE_API_URL` to their public addresses and run `npm run backend:verify`. If the catalogue falls back to built-in content, check the deployed function, origin, database migration and injected keys.

Signed-in tabs check for newer progress on return or reconnection. Unsaved work stays in the open tab and retries on reconnection. The dashboard shows the save status. If another device changed the same account, keep a copy of unsaved written answers before reloading the newer version. Sign-out warns before discarding unsaved work.

© 2026 Ashemu Studio. All Rights Reserved.
