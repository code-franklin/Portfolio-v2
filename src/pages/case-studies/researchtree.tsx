

import { useEffect, useRef } from "react";

type ResearchTreeCaseStudyProps = {
onBack: () => void;
};

export default function ResearchTreeCaseStudy({
onBack,
}: ResearchTreeCaseStudyProps) {
const pageRef = useRef<HTMLElement | null>(null);

useEffect(() => {
const page = pageRef.current;

if (!page) return;

const revealSections = Array.from(
page.querySelectorAll<HTMLElement>("[data-scroll-reveal]")
);

if (!window.IntersectionObserver) {
revealSections.forEach((section) => {
section.classList.add("researchtree-scroll-reveal--visible");
});

return;
}

const observer = new IntersectionObserver(
(entries) => {
entries.forEach((entry) => {
if (!entry.isIntersecting) return;

  entry.target.classList.add(
    "researchtree-scroll-reveal--visible"
  );

  observer.unobserve(entry.target);
});
},
{
threshold: 0.12,
rootMargin: "0px 0px -12% 0px",
}
);

revealSections.forEach((section) => {
observer.observe(section);
});

return () => observer.disconnect();

}, []);

return (

<main ref={pageRef} className="researchtree-page"> <style>{`

/* =========================================================

RESEARCHTREE CASE STUDY CONTENT
========================================================= */

.researchtree-case-content {
width: 100%;
padding-bottom: clamp(120px, 12vw, 240px);

background: #222423;
color: #ffffff;
}

.researchtree-content-container {
width: min(1664px, calc(100% - 256px));
margin-inline: auto;
}

.researchtree-content-section {
width: 100%;
}

.researchtree-section-title {
margin: 0 0 clamp(42px, 3.2vw, 62px);

color: var(--researchtree-green);

font-size: clamp(42px, 4.1667vw, 80px);
font-weight: 700;
line-height: 1;
letter-spacing: -0.045em;
}

.researchtree-content-copy {
margin: 0;

color: rgba(255, 255, 255, 0.9);

font-size: clamp(20px, 1.875vw, 36px);
font-weight: 400;
line-height: 1.22;
letter-spacing: -0.018em;
}

.researchtree-content-copy + .researchtree-content-copy {
margin-top: clamp(32px, 2.4vw, 46px);
}
/* Project Overview */

.researchtree-overview {
padding-top: clamp(40px, 4vw, 80px);
}

.researchtree-overview .researchtree-content-copy {
width: 100%;
max-width: 1610px;
}

/* Section-by-section slide-up fade-in */

.researchtree-scroll-reveal {
--researchtree-reveal-delay: 120ms;

opacity: 0;
transform: translate3d(0, 52px, 0);

transition:
opacity 760ms ease var(--researchtree-reveal-delay),
transform 760ms cubic-bezier(0.22, 1, 0.36, 1)
var(--researchtree-reveal-delay);

will-change: opacity, transform;
}

.researchtree-scroll-reveal--visible {
opacity: 1;
transform: translate3d(0, 0, 0);
}

@media (prefers-reduced-motion: reduce) {
.researchtree-scroll-reveal {
opacity: 1;
transform: none;
transition: none;
}
}

/* My Role */

.researchtree-role {
padding-top: clamp(150px, 12vw, 230px);
}

.researchtree-role-intro {
margin-bottom: clamp(42px, 3.2vw, 62px);
}

/* Five-image collage */

.researchtree-role-gallery {
display: grid;
grid-template-columns:
1.15fr
0.84fr
1.12fr
1fr;
grid-template-rows:
1.38fr
1fr;

width: 100%;
aspect-ratio: 1610 / 705;

gap: clamp(6px, 0.55vw, 11px);

overflow: hidden;
}

.researchtree-role-photo {
display: block;

width: 100%;
height: 100%;
min-width: 0;
min-height: 0;

object-fit: cover;

border-radius: clamp(7px, 0.65vw, 13px);
}

.researchtree-role-photo--one {
grid-column: 1;
grid-row: 1 / 3;
}

.researchtree-role-photo--two {
grid-column: 2 / 4;
grid-row: 1;
}

.researchtree-role-photo--three {
grid-column: 4;
grid-row: 1 / 3;
}

.researchtree-role-photo--four {
grid-column: 2;
grid-row: 2;
}

.researchtree-role-photo--five {
grid-column: 3;
grid-row: 2;
}

/* Responsibilities */
.researchtree-responsibilities {
width: min(1305px, 100%);
margin-top: clamp(34px, 2.8vw, 54px);
}

.researchtree-responsibilities-heading {
margin: 0 0 24px;

color: #ffffff;

font-size: clamp(20px, 1.875vw, 36px);
font-weight: 700;
line-height: 1.22;
letter-spacing: -0.018em;
}

.researchtree-responsibilities-list {
margin: 0;
padding-left: 1.2em;

color: rgba(255, 255, 255, 0.9);

font-size: clamp(20px, 1.875vw, 36px);
font-weight: 400;
line-height: 1.22;
letter-spacing: -0.018em;
}

.researchtree-responsibilities-list li {
padding-left: 0.12em;
}

/* Four users */

.researchtree-users-section {
padding-top: clamp(170px, 14vw, 270px);
}

.researchtree-users-layout {
display: grid;
grid-template-columns: 56% 44%;
gap: 0;
align-items: stretch;
}

.researchtree-users-layout > div:first-child {
padding-right: clamp(48px, 4vw, 76px);
}

.researchtree-challenge-title {
margin: 0 0 42px;

color: var(--researchtree-green);

font-size: clamp(30px, 2.5vw, 48px);
font-weight: 700;
line-height: 1.15;
letter-spacing: -0.03em;
}

.researchtree-challenge-copy {
max-width: 780px;
}

/* User list */

.researchtree-user-list {
display: grid;
gap: clamp(42px, 3vw, 58px);

padding-left: clamp(32px, 2.2vw, 42px);

border-left: 1px solid rgba(255, 255, 255, 0.12);
}

.researchtree-user-item {
display: grid;
grid-template-columns:
clamp(90px, 6.25vw, 120px)
minmax(0, 1fr);

gap: clamp(28px, 2.2vw, 42px);
align-items: center;
}

.researchtree-user-avatar {
display: block;

width: 100%;
height: auto;
aspect-ratio: 1;

object-fit: contain;
}

.researchtree-user-name {
margin: 0 0 12px;

color: var(--researchtree-green);

font-size: clamp(28px, 2.5vw, 48px);
font-weight: 700;
line-height: 1.1;
letter-spacing: -0.03em;
}
.researchtree-user-description {
max-width: 470px;
margin: 0;

color: rgba(255, 255, 255, 0.9);

font-size: clamp(18px, 1.6667vw, 32px);
font-weight: 400;
line-height: 1.22;
}

/* Large transition statements */

.researchtree-transition {
display: grid;
width: 100%;
min-height: clamp(620px, 53vw, 1020px);

padding:
clamp(120px, 11vw, 210px)
24px;

place-items: center;

text-align: center;
}

.researchtree-transition--first {
margin-top: clamp(110px, 10vw, 190px);
}

.researchtree-transition--second {
min-height: clamp(720px, 61vw, 1170px);
}

.researchtree-transition-text {
max-width: 1250px;
margin: 0;

color: #ffffff;

font-size: clamp(42px, 4.25vw, 82px);
font-weight: 700;
line-height: 1.16;
letter-spacing: -0.045em;
}

.researchtree-transition-text strong {
color: var(--researchtree-green);
font-weight: inherit;
}

/* Discovery and Research */

.researchtree-research-section {
width: 100%;
padding:
clamp(52px, 4vw, 78px)
0
clamp(130px, 12vw, 230px);

background: #222423;
}

.researchtree-research-layout {
display: grid;
grid-template-columns: minmax(0, 1.55fr) minmax(300px, 0.75fr);
gap: clamp(64px, 7vw, 134px);
align-items: center;
}

.researchtree-research-step {
margin: 0 0 clamp(26px, 2vw, 38px);

color: rgba(255, 255, 255, 0.95);

font-size: clamp(18px, 1.55vw, 30px);
font-weight: 700;
line-height: 1.2;
letter-spacing: -0.02em;
text-transform: uppercase;
}

.researchtree-research-title {
margin: 0 0 clamp(52px, 4.2vw, 80px);

color: var(--researchtree-green);

font-size: clamp(42px, 4.1667vw, 80px);
font-weight: 700;
line-height: 1;
letter-spacing: -0.045em;
}

.researchtree-research-lead {
max-width: 900px;
margin: 0 0 clamp(54px, 4.2vw, 82px);

color: #ffffff;

font-size: clamp(28px, 2.5vw, 48px);
font-weight: 700;
line-height: 1.2;
letter-spacing: -0.03em;
}

.researchtree-research-copy {
max-width: 1050px;
margin: 0;

color: rgba(255, 255, 255, 0.9);

font-size: clamp(20px, 1.875vw, 36px);
font-weight: 400;
line-height: 1.28;
letter-spacing: -0.018em;
}

.researchtree-research-art {
display: block;
width: min(100%, 500px);
height: auto;
justify-self: end;

object-fit: contain;

filter: drop-shadow(0 28px 38px rgba(0, 0, 0, 0.2));
}

.researchtree-interview-questions {
margin-top: clamp(130px, 12vw, 230px);
}

.researchtree-interview-title {
margin: 0 0 clamp(72px, 6vw, 116px);

color: var(--researchtree-green);

font-size: clamp(40px, 3.75vw, 72px);
font-weight: 700;
line-height: 1.05;
letter-spacing: -0.04em;
}

.researchtree-question-grid {
display: grid;
grid-template-columns: repeat(6, minmax(0, 1fr));
gap: clamp(16px, 1.25vw, 24px);
}

.researchtree-question-card {
display: grid;
min-height: clamp(118px, 10.4vw, 200px);
padding: clamp(28px, 2.6vw, 50px);
place-items: center;

color: rgba(255, 255, 255, 0.94);
background: #292b2a;

border: 1px solid rgba(255, 255, 255, 0.015);
border-radius: clamp(12px, 1vw, 20px);

font-size: clamp(18px, 1.55vw, 30px);
font-weight: 700;
line-height: 1.22;
letter-spacing: -0.02em;
text-align: center;
}

.researchtree-question-card:nth-child(1),
.researchtree-question-card:nth-child(2),
.researchtree-question-card:nth-child(6),
.researchtree-question-card:nth-child(7) {
grid-column: span 3;
}

.researchtree-question-card:nth-child(3),
.researchtree-question-card:nth-child(4),
.researchtree-question-card:nth-child(5) {
grid-column: span 2;
}

.researchtree-question-card:first-child {
place-items: center start;
text-align: left;
}

/* =========================================================
02 — DEFINE
========================================================= */

.researchtree-define-section {
width: 100%;
padding:
clamp(52px, 4vw, 78px)
0
clamp(130px, 12vw, 230px);
}

/* Section heading */

.researchtree-define-step {
margin: 0 0 1.8cqw;

color: #ffffff;
font-size: 2.2cqw;
font-weight: 700;
line-height: 1.2;
}

.researchtree-define-container {
container-type: inline-size;
}

.researchtree-define-title {
margin: 0;

color: var(--researchtree-green);
font-size: 4.8cqw;
font-weight: 700;
line-height: 1.08;
letter-spacing: -0.025em;
}

/* Process diagram */

.researchtree-define-flow {
display: grid;

grid-template-columns:
17%
18.2%
22.4%
18.2%
20%;

column-gap: 1.05%;
align-items: start;

margin-top: 3.4cqw;
margin-bottom: 7.3cqw;
}

/* Process items */

.researchtree-define-item {
min-width: 0;
}

.researchtree-define-artwork {
display: flex;
align-items: flex-end;
justify-content: flex-start;

width: 100%;
height: 15cqw;
}

/* Individual PNG sizes */

.researchtree-define-image {
display: block;
height: auto;
object-fit: contain;
}

.researchtree-define-image--paper {
width: 15cqw;
}

.researchtree-define-image--chatgpt {
width: 22cqw;
margin-left: -0cqw;
margin-bottom: -0.20cqw;
}

.researchtree-define-image--team {
width: 19.5cqw;
}

/* Diagram labels */

.researchtree-define-label {
margin: 2cqw 0 0;

color: #ffffff;
font-size: 2.5cqw;
font-weight: 700;
line-height: 1.15;
letter-spacing: -0.015em;

white-space: nowrap;
}

.researchtree-define-item--team
.researchtree-define-label {
text-align: center;
}

/* Connecting lines */

.researchtree-define-connector {
display: flex;
align-items: center;

height: 15cqw;
padding-top: 3.5cqw;
}

.researchtree-define-line {
display: block;
width: 100%;
height: auto;

object-fit: contain;
}

/* Explanation text */

.researchtree-define-details {
display: grid;
gap: 2.7cqw;
}

.researchtree-define-detail-title {
margin: 0 0 0.15cqw;

color: var(--researchtree-green);
font-size: 2.2cqw;
font-weight: 700;
line-height: 1.2;
text-transform: uppercase;
}

.researchtree-define-detail-copy {
margin: 0;

color: rgba(255, 255, 255, 0.94);
font-size: 2.2cqw;
font-weight: 400;
line-height: 1.23;
letter-spacing: -0.005em;
}

/* =========================================================
03 — IDEATION
========================================================= */

.researchtree-ideation-section {
width: 100%;
padding:
clamp(52px, 4vw, 78px)
0
clamp(140px, 12vw, 230px);
}

.researchtree-ideation-container {
container-type: inline-size;
}

.researchtree-ideation-step {
margin: 0 0 1.8cqw;

color: #ffffff;
font-size: 2.2cqw;
font-weight: 700;
line-height: 1.2;
text-transform: uppercase;
}

.researchtree-ideation-title {
max-width: 1180px;
margin: 0;

color: var(--researchtree-green);
font-size: 4.8cqw;
font-weight: 700;
line-height: 1.08;
letter-spacing: -0.025em;
}

.researchtree-ideation-gallery {
display: grid;
grid-template-columns: repeat(3, minmax(0, 1fr));
gap: 1.15cqw;

margin-top: 5.2cqw;
}

.researchtree-ideation-image {
display: block;
width: 100%;
height: auto;
aspect-ratio: 1.88 / 1;

object-fit: cover;
background: #171918;
}

.researchtree-ideation-copy {
display: grid;
gap: 2.5cqw;

margin-top: 3.7cqw;
}

.researchtree-ideation-paragraph {
max-width: 1560px;
margin: 0;

color: rgba(255, 255, 255, 0.94);
font-size: 2.2cqw;
font-weight: 400;
line-height: 1.23;
letter-spacing: -0.005em;
}

.researchtree-ideation-highlight {
color: var(--researchtree-green);
font-weight: 700;
}

.researchtree-ideation-wireframes {
width: 100%;
margin-top: 6cqw;
}

.researchtree-ideation-wireframes-image {
display: block;
width: 100%;
height: auto;
object-fit: contain;
}

/* =========================================================
HOW AI SUPPORTED MY PROCESS
========================================================= */

.researchtree-ai-section {
width: 100%;
padding:
clamp(52px, 4vw, 78px)
0
clamp(140px, 12vw, 230px);
}

.researchtree-ai-container {
container-type: inline-size;
}

.researchtree-ai-title {
margin: 0;

color: var(--researchtree-green);
font-size: 4.8cqw;
font-weight: 700;
line-height: 1.08;
letter-spacing: -0.025em;
text-align: center;
}

.researchtree-ai-layout {
display: grid;
grid-template-columns: minmax(0, 1fr) 22cqw minmax(0, 1fr);
grid-template-rows: repeat(2, 8.4cqw);
gap: 2.3cqw 2.6cqw;
align-items: stretch;

margin-top: 5.2cqw;
}

.researchtree-ai-card {
display: grid;
place-items: center;

min-width: 0;
padding: 1.3cqw 2.2cqw;

border-radius: 0.9cqw;
background: #292b2a;

color: rgba(255, 255, 255, 0.94);
font-size: 1.85cqw;
font-weight: 400;
line-height: 1.18;
text-align: center;
}

.researchtree-ai-logo-wrap {
display: grid;
grid-column: 2;
grid-row: 1 / 3;
place-items: center;
}

.researchtree-ai-logo {
display: block;
width: 21cqw;
height: 21cqw;
object-fit: contain;
}

.researchtree-ai-bottom {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 2.6cqw;

width: 72cqw;
margin: 3.2cqw auto 0;
}

.researchtree-ai-bottom .researchtree-ai-card {
min-height: 8.4cqw;
}

/* =========================================================
04 — DESIGN & PROTOTYPING
========================================================= */

.researchtree-design-section {
width: 100%;
padding:
clamp(52px, 4vw, 78px)
0
clamp(140px, 12vw, 230px);
}

.researchtree-design-container {
container-type: inline-size;
}

.researchtree-design-step {
margin: 0 0 1.8cqw;

color: #ffffff;
font-size: 2.2cqw;
font-weight: 700;
line-height: 1.2;
text-transform: uppercase;
}

.researchtree-design-title {
max-width: 1240px;
margin: 0;

color: var(--researchtree-green);
font-size: 4.8cqw;
font-weight: 700;
line-height: 1.08;
letter-spacing: -0.025em;
}

.researchtree-design-gallery {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 1.15cqw;

margin-top: 5.2cqw;
}

.researchtree-design-image {
display: block;
width: 100%;
height: auto;
aspect-ratio: 1.78 / 1;

object-fit: cover;
background: #171918;
}

.researchtree-design-copy {
display: grid;
gap: 2.5cqw;

margin-top: 4.2cqw;
}

.researchtree-design-paragraph {
max-width: 1580px;
margin: 0;

color: rgba(255, 255, 255, 0.94);
font-size: 2.2cqw;
font-weight: 400;
line-height: 1.23;
letter-spacing: -0.005em;
}

/* =========================================================
VISUAL IDENTITY SHOWCASE
========================================================= */

.researchtree-brand-showcase {
width: 100%;
margin-bottom: clamp(-240px, -12vw, -120px);
overflow: hidden;

background: #030303;
line-height: 0;
}

.researchtree-brand-showcase-image {
display: block;
height: auto;
margin-inline: auto;
object-fit: contain;
}

.researchtree-brand-showcase-image--guidelines {
width: min(100%, 1600px);
}

.researchtree-brand-showcase-image--laptop {
width: min(100%, 1920px);
}

/* =========================================================
FINAL DESIGN SYSTEM & DEVELOPMENT SECTION
========================================================= */

.researchtree-brand-showcase {
margin-bottom: 0;
}

.researchtree-final-section {
position: relative;
z-index: 2;

width: 100%;
margin-bottom: clamp(-240px, -12vw, -120px);
padding:
clamp(90px, 7vw, 135px)
0
clamp(130px, 10vw, 195px);

background: #030303;
}

.researchtree-final-section::before {
content: "";
position: absolute;
inset: -8px 0 auto;

height: 10px;
background: #030303;
}

.researchtree-final-container {
container-type: inline-size;
}

/* Type scale */

.researchtree-type-system {
width: 76cqw;
margin-inline: auto;
}

.researchtree-type-intro {
display: grid;
grid-template-columns: 0.92fr 1.08fr;
gap: 4.5cqw;
align-items: center;
}

.researchtree-type-aa {
margin: 0;

color: #ffffff;
font-family: "Open Sans", "Inter", sans-serif;
font-size: 18cqw;
font-weight: 700;
line-height: 0.78;
letter-spacing: -0.07em;
}

.researchtree-type-details {
min-height: 18cqw;
padding: 0.7cqw 0 0.7cqw 4.2cqw;

border-left: 1px solid rgba(255, 255, 255, 0.38);
}

.researchtree-type-family {
margin: 0 0 1.5cqw;

color: #ffffff;
font-size: 2.75cqw;
font-weight: 700;
line-height: 1.2;
text-transform: uppercase;
}

.researchtree-type-weights {
display: flex;
flex-wrap: wrap;
gap: 0;

margin: 0;

color: rgba(255, 255, 255, 0.92);
font-size: 1.9cqw;
line-height: 1.3;
}

.researchtree-type-weights span + span {
margin-left: 1.25cqw;
padding-left: 1.25cqw;
border-left: 1px solid rgba(255, 255, 255, 0.28);
}

.researchtree-type-weights span:nth-child(3) {
font-weight: 700;
}

.researchtree-type-weights span:nth-child(4) {
font-weight: 800;
}

.researchtree-type-alphabet {
margin: 5.2cqw 0 0;

color: rgba(255, 255, 255, 0.22);
font-size: 1.75cqw;
line-height: 1.35;
letter-spacing: 0.02em;
}

.researchtree-type-scale-list {
display: grid;
gap: 2.8cqw;

margin-top: 6.2cqw;
}

.researchtree-type-scale-row {
display: grid;
grid-template-columns: 14cqw minmax(0, 1fr);
gap: 2.8cqw;
align-items: center;
}

.researchtree-type-size {
color: rgba(255, 255, 255, 0.48);
font-size: 1.3cqw;
line-height: 1.2;
}

.researchtree-type-sample {
color: #ffffff;
font-family: "Open Sans", "Inter", sans-serif;
font-weight: 700;
line-height: 1;
letter-spacing: -0.025em;
white-space: nowrap;
}

.researchtree-type-sample--one {
font-size: 7.45cqw;
}

.researchtree-type-sample--two {
font-size: 4.58cqw;
}

.researchtree-type-sample--three {
font-size: 2.29cqw;
}

.researchtree-type-sample--four {
font-size: 2.1cqw;
}

.researchtree-type-sample--five {
font-size: 1.8cqw;
font-weight: 400;
}

/* Color palette */

.researchtree-color-palette {
display: grid;
grid-template-columns: repeat(4, minmax(0, 1fr));
gap: 2.2cqw;

width: 76cqw;
margin: 7.5cqw auto 0;
}

.researchtree-color-card {
min-width: 0;
}

.researchtree-color-swatch {
width: 100%;
aspect-ratio: 1;

border: 1px solid rgba(255, 255, 255, 0.08);
border-radius: 1.35cqw;
}

.researchtree-color-swatch--green {
background: #0bf677;
}

.researchtree-color-swatch--white {
background: #ffffff;
}

.researchtree-color-swatch--dark {
background: #1e1e1e;
}

.researchtree-color-swatch--grey {
background: #686868;
}

.researchtree-color-name {
margin: 1.2cqw 0 0.25cqw;

color: #ffffff;
font-size: 1.05cqw;
font-weight: 700;
line-height: 1.15;
text-transform: uppercase;
}

.researchtree-color-value {
margin: 0;

color: rgba(255, 255, 255, 0.55);
font-size: 0.8cqw;
line-height: 1.2;
text-transform: uppercase;
}

/* Laptop feature highlights */

.researchtree-feature-stack {
display: grid;
gap: 10cqw;

margin-top: 12cqw;
}

.researchtree-feature-row {
display: grid;
grid-template-columns: 58% 42%;
align-items: center;
}

.researchtree-feature-row--reverse {
grid-template-columns: 42% 58%;
}

.researchtree-feature-image {
display: block;
width: 100%;
height: auto;
object-fit: contain;
}

.researchtree-feature-copy {
position: relative;
z-index: 1;
}

.researchtree-feature-row:not(.researchtree-feature-row--reverse)
.researchtree-feature-copy {
margin-left: -3cqw;
}

.researchtree-feature-row--reverse
.researchtree-feature-copy {
margin-right: -3cqw;
}

.researchtree-feature-title {
margin: 0 0 0.6cqw;

color: var(--researchtree-green);
font-size: 2.1cqw;
font-weight: 700;
line-height: 1.1;
text-transform: uppercase;
}

.researchtree-feature-description {
max-width: 35cqw;
margin: 0;

color: rgba(255, 255, 255, 0.9);
font-size: 1.5cqw;
font-weight: 400;
line-height: 1.25;
}

/* Final interface gallery */

.researchtree-final-screen-grid {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 1.15cqw;

margin-top: 11cqw;
}

.researchtree-final-screen-image {
display: block;
width: 100%;
height: auto;
aspect-ratio: 1.78 / 1;

object-fit: cover;
background: #171918;
}

/* 05 — Coding & Development */

.researchtree-development {
margin-top: 13cqw;
}

.researchtree-development-step {
margin: 0 0 1.7cqw;

color: #ffffff;
font-size: 2.2cqw;
font-weight: 700;
line-height: 1.2;
text-transform: uppercase;
}

/* Shared divider for numbered process headings */

.researchtree-research-step,
.researchtree-define-step,
.researchtree-ideation-step,
.researchtree-design-step,
.researchtree-development-step {
display: flex;
align-items: center;
gap: 0.65em;
}

.researchtree-step-number,
.researchtree-step-label {
display: inline-block;
}

.researchtree-step-divider {
display: inline-block;
width: 2px;
height: 1.35em;
flex: 0 0 2px;

background: #5b5b5b;
}

.researchtree-development-title {
max-width: 82cqw;
margin: 0;

color: var(--researchtree-green);
font-size: 4.8cqw;
font-weight: 700;
line-height: 1.08;
letter-spacing: -0.025em;
}

.researchtree-development-gallery {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 1.15cqw;

margin-top: 4.8cqw;
}

.researchtree-development-image {
display: block;
width: 100%;
height: auto;
aspect-ratio: 1.78 / 1;

object-fit: cover;
background: #171918;
}

.researchtree-development-copy {
display: grid;
gap: 2cqw;

margin-top: 3.7cqw;
}

.researchtree-development-copy--closing {
margin-top: 3.7cqw;
}

.researchtree-development-paragraph,
.researchtree-development-list-title,
.researchtree-development-list {
max-width: none;
margin: 0;

color: rgba(255, 255, 255, 0.94);
font-size: clamp(20px, 1.875vw, 36px);
font-weight: 400;
line-height: 1.22;
letter-spacing: -0.018em;
}

.researchtree-development-list-title {
font-weight: 700;
}

.researchtree-development-list {
padding-left: clamp(26px, 2.2vw, 42px);
}

.researchtree-development-list li + li {
margin-top: clamp(3px, 0.2vw, 5px);
}

.researchtree-development-gallery--closing {
margin-top: 4.2cqw;
}

@media (max-width: 900px) {
.researchtree-research-layout {
grid-template-columns: 1fr;
}

.researchtree-research-art {
width: min(64vw, 430px);
justify-self: center;
}
}

@media (max-width: 700px) {
.researchtree-question-grid {
grid-template-columns: 1fr;
}

.researchtree-question-card,
.researchtree-question-card:nth-child(n) {
grid-column: 1;
}

.researchtree-question-card {
min-height: 116px;
}

.researchtree-define-step {
margin-bottom: 16px;
font-size: 16px;
}

.researchtree-define-title {
font-size: clamp(32px, 7vw, 48px);
}

.researchtree-define-flow {
margin-top: 36px;
margin-bottom: 42px;
}

.researchtree-define-label {
font-size: 2.5cqw;
}

.researchtree-define-details {
gap: 26px;
}

.researchtree-define-detail-title {
margin-bottom: 4px;
font-size: 16px;
}

.researchtree-define-detail-copy {
font-size: 16px;
line-height: 1.45;
}

.researchtree-define-break {
display: none;
}

.researchtree-ideation-step {
margin-bottom: 16px;
font-size: 16px;
}

.researchtree-ideation-title {
font-size: clamp(32px, 7vw, 48px);
}

.researchtree-ideation-gallery {
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 10px;

margin-top: 38px;
}

.researchtree-ideation-copy {
gap: 24px;
margin-top: 30px;
}

.researchtree-ideation-paragraph {
font-size: 16px;
line-height: 1.45;
}

.researchtree-ai-title,
.researchtree-design-title {
font-size: clamp(32px, 7vw, 48px);
}

.researchtree-ai-layout {
grid-template-columns: minmax(0, 1fr) 24cqw minmax(0, 1fr);
grid-template-rows: repeat(2, minmax(84px, auto));
gap: 14px;

margin-top: 38px;
}

.researchtree-ai-logo {
width: 23cqw;
height: 23cqw;
}

.researchtree-ai-card {
padding: 16px;
border-radius: 10px;
font-size: 15px;
}

.researchtree-ai-bottom {
gap: 14px;
width: 78cqw;
margin-top: 14px;
}

.researchtree-ai-bottom .researchtree-ai-card {
min-height: 84px;
}

.researchtree-design-step {
margin-bottom: 16px;
font-size: 16px;
}

.researchtree-design-gallery {
gap: 10px;
margin-top: 38px;
}

.researchtree-design-copy {
gap: 24px;
margin-top: 30px;
}

.researchtree-design-paragraph {
font-size: 16px;
line-height: 1.45;
}

.researchtree-final-section {
padding-top: 64px;
}
}

@media (max-width: 480px) {
.researchtree-ideation-gallery {
grid-template-columns: 1fr;
}

.researchtree-ai-layout {
grid-template-columns: 1fr;
grid-template-rows: auto;
}

.researchtree-ai-logo-wrap {
grid-column: 1;
grid-row: auto;
order: -1;
}

.researchtree-ai-logo {
width: 180px;
height: 180px;
}

.researchtree-ai-bottom,
.researchtree-design-gallery {
grid-template-columns: 1fr;
width: 100%;
}
}

/* =========================================================
RESPONSIVE
========================================================= */

@media (max-width: 1000px) {

.researchtree-users-layout > div:first-child {
padding-right: 0;
}

.researchtree-user-list {
padding-top: 48px;
padding-left: 0;

border-top: 1px solid rgba(255, 255, 255, 0.12);
border-left: 0;
}

.researchtree-desktop-break {
display: none;
}
.researchtree-content-container {
width: min(100% - 48px, 1610px);
}

.researchtree-users-layout {
grid-template-columns: 1fr;
gap: 72px;
}

.researchtree-challenge-copy {
max-width: none;
}

.researchtree-user-list {
grid-template-columns: repeat(2, minmax(0, 1fr));
}
}

@media (max-width: 700px) {
.researchtree-content-container {
width: calc(100% - 32px);
}

.researchtree-section-title {
font-size: clamp(38px, 11vw, 56px);
}

.researchtree-role-gallery {
grid-template-columns: repeat(2, minmax(0, 1fr));
grid-template-rows: repeat(3, 180px);

aspect-ratio: auto;

}

.researchtree-role-photo--one {
grid-column: 1;
grid-row: 1 / 3;
}

.researchtree-role-photo--two {
grid-column: 2;
grid-row: 1;
}

.researchtree-role-photo--three {
grid-column: 2;
grid-row: 2;
}

.researchtree-role-photo--four {
grid-column: 1;
grid-row: 3;
}

.researchtree-role-photo--five {
grid-column: 2;
grid-row: 3;
}

.researchtree-user-list {
grid-template-columns: 1fr;
}

.researchtree-transition {
min-height: 580px;
}

.researchtree-transition--second {
min-height: 700px;
}

.researchtree-transition-text {
font-size: clamp(38px, 10vw, 58px);
}
}

@media (max-width: 440px) {
.researchtree-role-gallery {
grid-template-rows: repeat(3, 145px);
}

.researchtree-user-item {
grid-template-columns: 66px minmax(0, 1fr);
gap: 18px;
}
}
.researchtree-page,
.researchtree-page * {
box-sizing: border-box;
}

.researchtree-page {
  --researchtree-green: #0bf677;
  --researchtree-background: #202221;
  --researchtree-stage-background: #151a17;

  width: 100%;
  min-height: 100vh;
  margin: 0;
  overflow-x: hidden;

  background: var(--researchtree-background);
  color: #ffffff;

  font-family:
    "Inter",
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
}

.researchtree-hero {
  width: 100%;
  background: var(--researchtree-background);
}

/* Green visual section */

.researchtree-visual {
  position: relative;
  isolation: isolate;

  width: 100%;
  height: clamp(580px, 53.65vw, 1030px);

  overflow: hidden;
  background:
    linear-gradient(
      180deg,
      #151917 0%,
      #102819 100%
    );
}

.researchtree-background {
  position: absolute;
  inset: 0;
  z-index: 0;

  display: block;
  width: 100%;
  height: 100%;

  object-fit: cover;
  object-position: center center;

  pointer-events: none;
  user-select: none;
}

/* Subtle shading matching the reference */

.researchtree-visual::after {
  content: "";

  position: absolute;
  inset: 0;
  z-index: 1;

  background:
    linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.08) 0%,
      rgba(0, 0, 0, 0) 45%,
      rgba(0, 0, 0, 0.08) 100%
    );

  pointer-events: none;
}

/* Back button */

.researchtree-back {
  position: absolute;
  top: clamp(26px, 3.2vw, 62px);
  left: clamp(24px, 5.2vw, 100px);
  z-index: 4;

  display: inline-grid;
  width: 44px;
  height: 44px;
  padding: 0;
  place-items: center;

  color: rgba(255, 255, 255, 0.78);
  background: rgba(0, 0, 0, 0.08);

  border: 1px solid transparent;
  border-radius: 50%;

  cursor: pointer;

  transition:
    color 180ms ease,
    background-color 180ms ease,
    border-color 180ms ease,
    transform 180ms ease;
}

.researchtree-back:hover {
  color: #ffffff;
  background: rgba(0, 0, 0, 0.28);
  border-color: rgba(255, 255, 255, 0.12);

  transform: translateX(-3px);
}

.researchtree-back:focus-visible {
  outline: 2px solid var(--researchtree-green);
  outline-offset: 4px;
}

.researchtree-back svg {
  width: 21px;
  height: 21px;
}

/* Main laptop image */

.researchtree-laptop {
  position: absolute;
  left: 50%;
  bottom: -1px;
  z-index: 2;

  display: block;

  width: min(66.51vw, 1277px);
  max-width: calc(100% - 48px);
  height: auto;

  object-fit: contain;
  object-position: center bottom;

  transform: translateX(-50%);

  filter:
    drop-shadow(
      0 30px 44px rgba(0, 0, 0, 0.26)
    );

  pointer-events: none;
  user-select: none;
}

/* Title and project information */
/* ResearchTree project introduction */

.researchtree-identity {
width: 100%;
padding:
clamp(80px, 7vw, 136px)
clamp(24px, 4.2vw, 82px)
clamp(100px, 8vw, 154px);

color: #ffffff;
background: #222423;
border-top: 1px solid rgba(255, 255, 255, 0.04);
}

/* Logo and title */

.researchtree-brand-row {
display: flex;
align-items: center;
justify-content: center;
gap: clamp(20px, 2vw, 38px);

width: 100%;
}

.researchtree-logo-mark {
flex: 0 0 auto;

display: block;
width: clamp(82px, 9.64vw, 185px);
height: auto;
aspect-ratio: 1;

object-fit: contain;
}

.researchtree-title {
margin: 0;

color: #ffffff;

font-size: clamp(64px, 7.6vw, 146px);
font-weight: 650;
line-height: 0.92;
letter-spacing: -0.065em;
white-space: nowrap;
}

/* Description below title */

.researchtree-description {
max-width: 1380px;
margin:
clamp(30px, 2.5vw, 48px)
auto
0;

color: rgba(255, 255, 255, 0.82);

font-size: clamp(22px, 2.05vw, 39px);
font-weight: 400;
line-height: 1.28;
letter-spacing: -0.025em;
text-align: center;
}

/* Project details card */

/* Role, Duration and Tools container */

.researchtree-project-info-scroll {
width: 100%;
margin-top: clamp(72px, 5.2vw, 100px);

overflow-x: auto;
scrollbar-width: none;
}

.researchtree-project-info-scroll::-webkit-scrollbar {
display: none;
}

.researchtree-project-info {
container-type: inline-size;

position: relative;

width: min(1274px, 100%);
min-width: 760px;
aspect-ratio: 1274 / 299;

margin: 0 auto;
}

.researchtree-info-background {
position: absolute;
inset: 0;
z-index: 0;

display: block;
width: 100%;
height: 100%;

object-fit: contain;

pointer-events: none;
user-select: none;
}

.researchtree-info-content-wrapper {
position: absolute;
inset: 0;
z-index: 1;

display: grid;
grid-template-columns:
27%
20.5%
minmax(0, 1fr);

column-gap: 11.2%;

padding-top: 4.4cqw;
padding-right: 12.6%;
padding-left: 19%;

text-align: left;
}

.researchtree-info-column {
min-width: 0;
}

.researchtree-info-heading {
margin: 0 0 0.75cqw;

color: #13f781;

font-size: clamp(18px, 2.35cqw, 30px);
font-weight: 600;
line-height: 1.15;
letter-spacing: -0.025em;
}

.researchtree-info-value {
margin: 0;

color: rgba(255, 255, 255, 0.9);

font-size: clamp(15px, 1.88cqw, 24px);
font-weight: 400;
line-height: 1.4;
letter-spacing: -0.02em;
}

.researchtree-tools-list {
margin: 0;
padding-left: 1.25em;

color: rgba(255, 255, 255, 0.9);

font-size: clamp(15px, 1.88cqw, 24px);
font-weight: 400;
line-height: 1.4;
letter-spacing: -0.02em;
}

.researchtree-tools-list li {
padding-left: 0.1em;
}

@media (max-width: 800px) {
.researchtree-project-info-scroll {
margin-top: 64px;
}

.researchtree-project-info {
/*

Pinapanatili ang tamang proportion ng
container.png. Swipe horizontally sa mobile.
*/
min-width: 760px;
}
}
@media (max-width: 560px) {
.researchtree-project-info-scroll {
width: calc(100% + 20px);
margin-top: 48px;
margin-right: -20px;
}
}
.researchtree-tools {
align-items: flex-start;
flex-direction: column;

  gap: 20px;
}
}

.researchtree-meta-item {
  padding: 24px 18px;
}

.researchtree-meta-item + .researchtree-meta-item {
  border-left: 1px solid rgba(255, 255, 255, 0.1);
}

.researchtree-meta-label {
  display: block;
  margin-bottom: 8px;

  color: var(--researchtree-green);

  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.researchtree-meta-value {
  display: block;

  color: rgba(255, 255, 255, 0.82);

  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
}

.researchtree-sr-only {
  position: absolute;

  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;

  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Tablet and mobile */

@media (max-width: 800px) {
  .researchtree-visual {
    height: clamp(520px, 92vw, 700px);
  }

  .researchtree-background {
    object-position: center center;
  }

  .researchtree-laptop {
    width: min(112vw, 880px);
    max-width: none;
  }

  .researchtree-back {
    top: 22px;
    left: 20px;
  }
}

@media (max-width: 560px) {
  .researchtree-visual {
    height: clamp(480px, 125vw, 590px);
  }

  .researchtree-laptop {
    width: 124vw;
  }

  .researchtree-identity {
    padding:
      48px
      20px
      72px;
  }

  .researchtree-wordmark {
    gap: 12px;
  }

  .researchtree-title {
    font-size: clamp(42px, 12vw, 64px);
  }

  .researchtree-logo-mark {
    width: clamp(42px, 12vw, 58px);
  }

  .researchtree-meta {
    grid-template-columns: 1fr;
  }

  .researchtree-meta-item + .researchtree-meta-item {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    border-left: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .researchtree-back {
    transition: none;
  }
}
`}</style>

<section className="researchtree-hero" aria-labelledby="researchtree-title" > <div className="researchtree-visual"> <img className="researchtree-background" src="/projects/researchtree/media/bg-animated.gif" alt="" aria-hidden="true" />

  <button
    className="researchtree-back"
    type="button"
    onClick={onBack}
    aria-label="Back to Selected Work"
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M19 12H5M11 6l-6 6 6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>

    <span className="researchtree-sr-only">
      Back to Selected Work
    </span>
  </button>

  <img
    className="researchtree-laptop"
    src="/projects/researchtree/media/laptop.png"
    alt="ResearchTree research portal dashboard displayed on a laptop"
    />
</div>
<div className="researchtree-identity">

<div className="researchtree-brand-row"> <img className="researchtree-logo-mark" src="/projects/researchtree/media/logo.png" alt="" aria-hidden="true" />

<h1 className="researchtree-title" id="researchtree-title" > ResearchTree </h1>

</div>

<p className="researchtree-description"> Designing a Web-Based Research Management Portal <br className="researchtree-description-break" /> {" "} for Title Proposals, Adviser Matching, Manuscript Revision, and Grading </p>

<div className="researchtree-project-info-scroll"> <div className="researchtree-project-info" aria-label="ResearchTree project information" > <img className="researchtree-info-background" src="/projects/researchtree/media/container.png" alt="" aria-hidden="true" />

<div className="researchtree-info-content-wrapper"> <div className="researchtree-info-column"> <h2 className="researchtree-info-heading"> My Role </h2>

<p className="researchtree-info-value">
  UI/UX Designer
  <br />
  Front-End Dev
  <br />
  Design QA
</p>
</div>

<div className="researchtree-info-column"> <h2 className="researchtree-info-heading"> Duration </h2>

<p className="researchtree-info-value">
  4 Months
</p>
</div>

<div className="researchtree-info-column"> <h2 className="researchtree-info-heading"> Tools </h2>

<ul className="researchtree-tools-list">
  <li>Figma</li>
  <li>Photoshop</li>
  <li>ChatGPT</li>
  <li>React.js</li>
</ul>
</div> </div>

</div> </div> </div> </section> <article className="researchtree-case-content"> <div className="researchtree-content-container"> {/* Project Overview */}

<section className="researchtree-content-section researchtree-overview researchtree-scroll-reveal" data-scroll-reveal="true" aria-labelledby="researchtree-overview-title" > <h2 className="researchtree-section-title" id="researchtree-overview-title" > Project Overview </h2>

<p className="researchtree-content-copy"> ResearchTree is a web-based platform designed to simplify how students, advisers, panelists, <br className="researchtree-desktop-break" />{" "} and research administrators manage the research process at Laguna State Polytechnic <br className="researchtree-desktop-break" />{" "} University – Los Baños Campus. </p>

<p className="researchtree-content-copy"> Instead of relying on scattered documents, manual follow-ups, and face-to-face revisions, <br className="researchtree-desktop-break" />{" "} the platform brings title proposals, manuscript discovery, adviser matching, revisions, grading, <br className="researchtree-desktop-break" />{" "} progress tracking, and research analytics into one system. </p> </section>

{/* My Role */}

<section className="researchtree-content-section researchtree-role researchtree-scroll-reveal" data-scroll-reveal="true" aria-labelledby="researchtree-role-title" > <h2 className="researchtree-section-title" id="researchtree-role-title" > My Role </h2>

<p className="researchtree-content-copy researchtree-role-intro"> I worked as the UI/UX Designer and Front-End Developer for the project. </p>

<div className="researchtree-role-gallery" aria-label="ResearchTree development team photos" > <img className="researchtree-role-photo researchtree-role-photo--one" src="/projects/researchtree/media/img-a1.png" alt="Working on the ResearchTree interface using a laptop" loading="lazy" />

<img
  className="researchtree-role-photo researchtree-role-photo--two"
  src="/projects/researchtree/media/img-a2.png"
  alt="ResearchTree development team working together"
  loading="lazy"
/>

<img
  className="researchtree-role-photo researchtree-role-photo--three"
  src="/projects/researchtree/media/img-a5.png"
  alt="ResearchTree source code displayed on a laptop"
  loading="lazy"
/>

<img
  className="researchtree-role-photo researchtree-role-photo--four"
  src="/projects/researchtree/media/img-a3.png"
  alt="Front-end development work for ResearchTree"
  loading="lazy"
/>

<img
  className="researchtree-role-photo researchtree-role-photo--five"
  src="/projects/researchtree/media/img-a4.png"
  alt="ResearchTree team testing the application"
  loading="lazy"
/>
</div>

<div className="researchtree-responsibilities"> <h3 className="researchtree-responsibilities-heading"> My responsibilities included: </h3>

<ul className="researchtree-responsibilities-list">
  <li>Understanding the existing research workflow</li>

  <li>
    Organizing user roles and system requirements
  </li>

  <li>
    Creating user flows, wireframes, and interface designs
  </li>

  <li>
    Building interactive prototypes in Figma
  </li>

  <li>
    Implementing the front end using React and Tailwind CSS
  </li>

  <li>
    Supporting API integration, testing, and selected
    backend tasks
  </li>

  <li>
    Reviewing the implemented interface for design
    consistency and usability
  </li>
</ul>
</div> </section>

{/* Four different users */}

<section className="researchtree-content-section researchtree-users-section researchtree-scroll-reveal" data-scroll-reveal="true" aria-labelledby="researchtree-users-title" > <h2 className="researchtree-section-title" id="researchtree-users-title" > One system, four different users </h2>

<div className="researchtree-users-layout"> <div> <h3 className="researchtree-challenge-title"> The Challenge </h3>

  <div className="researchtree-challenge-copy">
    <p className="researchtree-content-copy">
      The existing research process involved several
      manual and disconnected steps.
    </p>

    <p className="researchtree-content-copy">
      Students had difficulty checking whether similar
      research topics already existed. Revisions often
      depended on the availability of advisers and
      panelists.
    </p>

    <p className="researchtree-content-copy">
      Research heads also had to manually monitor
      proposals, assignments, manuscript progress, and
      grades.
    </p>

    <p className="researchtree-content-copy">
      Each role needed different permissions, dashboards,
      and workflows—without making the system difficult.
    </p>
  </div>
</div>

<div
  className="researchtree-user-list"
  aria-label="ResearchTree users"
>
  <article className="researchtree-user-item">
    <img
      className="researchtree-user-avatar"
      src="/projects/researchtree/media/user-vector-photo01.png"
      alt=""
      aria-hidden="true"
      loading="lazy"
    />

    <div>
      <h3 className="researchtree-user-name">
        Students
      </h3>

      <p className="researchtree-user-description">
        Discover topics, submit proposals, and track
        revisions
      </p>
    </div>
  </article>

  <article className="researchtree-user-item">
    <img
      className="researchtree-user-avatar"
      src="/projects/researchtree/media/user-vector-photo02.png"
      alt=""
      aria-hidden="true"
      loading="lazy"
    />

    <div>
      <h3 className="researchtree-user-name">
        Advisers
      </h3>

      <p className="researchtree-user-description">
        Guide students, review work, and provide feedback
      </p>
    </div>
  </article>

  <article className="researchtree-user-item">
    <img
      className="researchtree-user-avatar"
      src="/projects/researchtree/media/user-vector-photo03.png"
      alt=""
      aria-hidden="true"
      loading="lazy"
    />

    <div>
      <h3 className="researchtree-user-name">
        Panelists
      </h3>

      <p className="researchtree-user-description">
        Evaluate manuscripts, comment, and record grades
      </p>
    </div>
  </article>

  <article className="researchtree-user-item">
    <img
      className="researchtree-user-avatar"
      src="/projects/researchtree/media/user-vector-photo04.png"
      alt=""
      aria-hidden="true"
      loading="lazy"
    />

    <div>
      <h3 className="researchtree-user-name">
        Research Head
      </h3>

      <p className="researchtree-user-description">
        Assign users, monitor progress, and manage research
        activity
      </p>
    </div>
  </article>
</div>
</div> </section>

</div>

{/* First transition statement */}

<section className="researchtree-transition researchtree-transition--first researchtree-scroll-reveal" data-scroll-reveal="true" aria-label="ResearchTree outcome" > <p className="researchtree-transition-text"> From a complex research workflow <br /> <strong>to a working platform.</strong> </p> </section>

{/* Second transition statement */}

<section className="researchtree-transition researchtree-transition--second researchtree-scroll-reveal" data-scroll-reveal="true" aria-label="ResearchTree design process introduction" > <p className="researchtree-transition-text"> Here's how ResearchTree <br /> was <strong>researched, designed, built,</strong> <br /> and <strong>validated.</strong> </p> </section>

{/* Discovery and Research */}

<section className="researchtree-research-section researchtree-scroll-reveal" data-scroll-reveal="true" aria-labelledby="researchtree-research-title" > <div className="researchtree-content-container"> <div className="researchtree-research-layout"> <div> <p className="researchtree-research-step"> <span className="researchtree-step-number">01</span> <span className="researchtree-step-divider" aria-hidden="true" /> <span className="researchtree-step-label">Research</span> </p>

      <h2
        className="researchtree-research-title"
        id="researchtree-research-title"
      >
        Discovery and Research
      </h2>

      <p className="researchtree-research-lead">
        Before designing the system, we first understood how
        research actually worked.
      </p>

      <p className="researchtree-research-copy">
        We interviewed advisers and panelists to understand their
        responsibilities, pain points, and the real process used at
        LSPU Los Baños.
      </p>
    </div>

    <img
      className="researchtree-research-art"
      src="/projects/researchtree/media/paper.png"
      alt="Illustration of interview notes and research documents"
      loading="lazy"
    />
  </div>

  <div className="researchtree-interview-questions">
    <h3 className="researchtree-interview-title">
      Stakeholder Interview Questions
    </h3>

    <div className="researchtree-question-grid">
      <article className="researchtree-question-card">
        Before designing the system, we first understood how
        research actually worked.
      </article>

      <article className="researchtree-question-card">
        How are advisers and panelists assigned?
      </article>

      <article className="researchtree-question-card">
        Where do delays usually happen?
      </article>

      <article className="researchtree-question-card">
        How are revisions and feedback shared?
      </article>

      <article className="researchtree-question-card">
        How is research progress monitored?
      </article>

      <article className="researchtree-question-card">
        What information should each user role be allowed to access?
      </article>

      <article className="researchtree-question-card">
        How do students check whether a similar research topic
        already exists?
      </article>
    </div>
  </div>
</div>
</section>

{/* 02 — Define */}

<section className="researchtree-define-section researchtree-scroll-reveal" data-scroll-reveal="true" aria-labelledby="researchtree-define-title" > <div className="researchtree-content-container researchtree-define-container">

{/* Section heading */}

<p className="researchtree-define-step">
  <span className="researchtree-step-number">02</span>
  <span className="researchtree-step-divider" aria-hidden="true" />
  <span className="researchtree-step-label">DEFINE</span>
</p>

<h2
  className="researchtree-define-title"
  id="researchtree-define-title"
>
  From findings to decisions.
</h2>

{/* Process diagram */}

<div className="researchtree-define-flow">

  {/* Interview Findings */}

  <div className="researchtree-define-item">
    <div className="researchtree-define-artwork">
      <img
        className="researchtree-define-image researchtree-define-image--paper"
        src="/projects/researchtree/media/mini-paper.png"
        alt=""
        loading="lazy"
      />
    </div>

    <h3 className="researchtree-define-label">
      Interview Findings
    </h3>
  </div>

  {/* Line 01 */}

  <div className="researchtree-define-connector">
    <img
      className="researchtree-define-line"
      src="/projects/researchtree/media/line01.png"
      alt=""
      aria-hidden="true"
      loading="lazy"
    />
  </div>

  {/* ChatGPT-Assisted */}

  <div className="researchtree-define-item">
    <div className="researchtree-define-artwork">
      <img
        className="researchtree-define-image researchtree-define-image--chatgpt"
        src="/projects/researchtree/media/chatgpt.png"
        alt=""
        loading="lazy"
      />
    </div>

    <h3 className="researchtree-define-label">
      ChatGPT-Assisted
    </h3>
  </div>

  {/* Line 02 */}

  <div className="researchtree-define-connector">
    <img
      className="researchtree-define-line"
      src="/projects/researchtree/media/line02.png"
      alt=""
      aria-hidden="true"
      loading="lazy"
    />
  </div>

  {/* Team Review */}

  <div className="researchtree-define-item researchtree-define-item--team">
    <div className="researchtree-define-artwork">
      <img
        className="researchtree-define-image researchtree-define-image--team"
        src="/projects/researchtree/media/team-review.png"
        alt=""
        loading="lazy"
      />
    </div>

    <h3 className="researchtree-define-label">
      Team Review
    </h3>
  </div>

</div>

{/* Explanation */}

<div className="researchtree-define-details">

  <div className="researchtree-define-detail">
    <h3 className="researchtree-define-detail-title">
      Interview Findings
    </h3>

    <p className="researchtree-define-detail-copy">
      We gathered insights from advisers and panelists
      about their existing workflow, responsibilities,
      <br className="researchtree-define-break" />{" "}
      and recurring challenges.
    </p>
  </div>

  <div className="researchtree-define-detail">
    <h3 className="researchtree-define-detail-title">
      ChatGPT-Assisted Synthesis
    </h3>

    <p className="researchtree-define-detail-copy">
      I used ChatGPT to group the collected information
      into pain points, user roles, workflow stages,
      <br className="researchtree-define-break" />{" "}
      and possible system requirements.
    </p>
  </div>

  <div className="researchtree-define-detail">
    <h3 className="researchtree-define-detail-title">
      Team Review
    </h3>

    <p className="researchtree-define-detail-copy">
      We reviewed the AI-organized findings, corrected
      missing context, and made the final decisions
      <br className="researchtree-define-break" />{" "}
      based on the university’s actual research process.
    </p>
  </div>

</div>
</div> </section>

{/* 03 — Ideation */}

<section className="researchtree-ideation-section researchtree-scroll-reveal" data-scroll-reveal="true" aria-labelledby="researchtree-ideation-title" > <div className="researchtree-content-container researchtree-ideation-container"> <p className="researchtree-ideation-step"> <span className="researchtree-step-number">03</span> <span className="researchtree-step-divider" aria-hidden="true" /> <span className="researchtree-step-label">Ideation</span> </p>

<h2
  className="researchtree-ideation-title"
  id="researchtree-ideation-title"
>
  Exploring possible solutions
  <br />
  before designing the interface.
</h2>

<div
  className="researchtree-ideation-gallery"
  aria-label="ResearchTree ideation process"
>
  <img
    className="researchtree-ideation-image"
    src="/projects/researchtree/media/img-b1.png"
    alt="Early ResearchTree user-flow sketches"
    loading="lazy"
  />

  <img
    className="researchtree-ideation-image"
    src="/projects/researchtree/media/img-b2.png"
    alt="Early dashboard layout exploration"
    loading="lazy"
  />

  <img
    className="researchtree-ideation-image"
    src="/projects/researchtree/media/img-b3.png"
    alt="Feature ideas organized in FigJam"
    loading="lazy"
  />

  <img
    className="researchtree-ideation-image"
    src="/projects/researchtree/media/img-b4.png"
    alt="Team review of a ResearchTree system diagram"
    loading="lazy"
  />

  <img
    className="researchtree-ideation-image"
    src="/projects/researchtree/media/img-b5.png"
    alt="Team discussion of an early user flow"
    loading="lazy"
  />

  <img
    className="researchtree-ideation-image"
    src="/projects/researchtree/media/img-b6.png"
    alt="ResearchTree interface references and components"
    loading="lazy"
  />

  <img
    className="researchtree-ideation-image"
    src="/projects/researchtree/media/img-b7.png"
    alt="Student dashboard design explorations"
    loading="lazy"
  />

  <img
    className="researchtree-ideation-image"
    src="/projects/researchtree/media/img-b8.png"
    alt="Student dashboard layout iterations"
    loading="lazy"
  />

  <img
    className="researchtree-ideation-image"
    src="/projects/researchtree/media/img-b9.png"
    alt="Team review of the ResearchTree information structure"
    loading="lazy"
  />
</div>

<div className="researchtree-ideation-copy">
  <p className="researchtree-ideation-paragraph">
    During ideation, I worked with a teammate to explore possible
    features, user flows, and system structures before moving into
    detailed interface design.
  </p>

  <p className="researchtree-ideation-paragraph">
    I used ChatGPT to clarify complex requirements, generate alternative
    ideas, and identify possible edge cases. {" "}
    <strong className="researchtree-ideation-highlight">
      I also collected references from Dribbble, Behance, Pinterest, and
      existing websites, then organized screenshots, notes, sketches, and
      early flows in FigJam.
    </strong>
  </p>

  <p className="researchtree-ideation-paragraph">
    We reviewed the ideas together and selected directions based on user
    needs, LSPU’s actual research process, and technical feasibility.
  </p>
</div>

<div className="researchtree-ideation-wireframes">
  <img
    className="researchtree-ideation-wireframes-image"
    src="/projects/researchtree/media/wireframes.png"
    alt="ResearchTree FigJam wireframes and early interface explorations"
    loading="lazy"
  />
</div>
</div> </section>

{/* How AI Supported My Process */}

<section
  className="researchtree-ai-section researchtree-scroll-reveal"
  data-scroll-reveal="true"
  aria-labelledby="researchtree-ai-title"
>
  <div className="researchtree-content-container researchtree-ai-container">
    <h2 className="researchtree-ai-title" id="researchtree-ai-title">
      How AI Supported My Process
    </h2>

    <div className="researchtree-ai-layout">
      <div className="researchtree-ai-card">
        Break down complex requirements
      </div>

      <div className="researchtree-ai-logo-wrap">
        <img
          className="researchtree-ai-logo"
          src="/projects/researchtree/media/logo-chatgpt.png"
          alt="ChatGPT"
          loading="lazy"
        />
      </div>

      <div className="researchtree-ai-card">
        Explore possible user flows and
        <br />
        feature structures
      </div>

      <div className="researchtree-ai-card">
        Generate alternative ideas
      </div>

      <div className="researchtree-ai-card">
        Identify edge cases
      </div>
    </div>

    <div className="researchtree-ai-bottom">
      <div className="researchtree-ai-card">
        Improve interface copy
      </div>

      <div className="researchtree-ai-card">
        Troubleshoot implementation issues
      </div>
    </div>
  </div>
</section>

{/* 04 — Design & Prototyping */}

<section
  className="researchtree-design-section researchtree-scroll-reveal"
  data-scroll-reveal="true"
  aria-labelledby="researchtree-design-title"
>
  <div className="researchtree-content-container researchtree-design-container">
    <p className="researchtree-design-step">
      <span className="researchtree-step-number">04</span>
      <span className="researchtree-step-divider" aria-hidden="true" />
      <span className="researchtree-step-label">Design &amp; Prototyping</span>
    </p>

    <h2 className="researchtree-design-title" id="researchtree-design-title">
      From early layouts
      <br />
      to a clear, usable interface.
    </h2>

    <div
      className="researchtree-design-gallery"
      aria-label="ResearchTree interface design and prototyping process"
    >
      <img
        className="researchtree-design-image"
        src="/projects/researchtree/media/img-c1.png"
        alt="ResearchTree analytics and manuscript interface explorations in Figma"
        loading="lazy"
      />

      <img
        className="researchtree-design-image"
        src="/projects/researchtree/media/img-c2.png"
        alt="ResearchTree manuscript discovery interface in Figma"
        loading="lazy"
      />

      <img
        className="researchtree-design-image"
        src="/projects/researchtree/media/img-c3.png"
        alt="ResearchTree student prototype connections in Figma"
        loading="lazy"
      />

      <img
        className="researchtree-design-image"
        src="/projects/researchtree/media/img-c4.png"
        alt="ResearchTree analytics prototype connections in Figma"
        loading="lazy"
      />
    </div>

    <div className="researchtree-design-copy">
      <p className="researchtree-design-paragraph">
        I started with simple, low-fidelity layouts to maintain momentum and
        avoid trying to perfect the interface too early. This allowed me to
        focus first on the content hierarchy, key user actions, and role-based
        workflows.
      </p>

      <p className="researchtree-design-paragraph">
        Once the main flows were clear, I gradually refined the visual design,
        reusable components, spacing, and interaction details in Figma.
        ChatGPT supported the process by helping me explore alternatives,
        improve interface copy, and troubleshoot implementation ideas.
      </p>

      <p className="researchtree-design-paragraph">
        AI helped me iterate faster, but I still evaluated every suggestion
        based on user needs, technical feasibility, and LSPU’s actual research
        process.
      </p>
    </div>
  </div>
</section>

{/* ResearchTree visual identity showcase */}

<section
  className="researchtree-brand-showcase researchtree-scroll-reveal"
  data-scroll-reveal="true"
  aria-label="ResearchTree logo guidelines and interface presentation"
>
  <img
    className="researchtree-brand-showcase-image researchtree-brand-showcase-image--guidelines"
    src="/projects/researchtree/media/logo-guidelines.png"
    alt="ResearchTree primary logo and logo mark guidelines"
    loading="lazy"
  />

  <img
    className="researchtree-brand-showcase-image researchtree-brand-showcase-image--laptop"
    src="/projects/researchtree/media/laptop-mockup-black.png"
    alt="ResearchTree sign-in interface displayed on a black laptop mockup"
    loading="lazy"
  />
</section>

{/* Final design system and development section */}

<section
  className="researchtree-final-section"
  aria-label="ResearchTree design system, key interfaces, and development process"
>
  <div className="researchtree-content-container researchtree-final-container">
    {/* Typography and color system */}

    <div
      className="researchtree-scroll-reveal"
      data-scroll-reveal="true"
    >
      <div className="researchtree-type-system">
        <div className="researchtree-type-intro">
          <p className="researchtree-type-aa">Aa</p>

          <div className="researchtree-type-details">
            <p className="researchtree-type-family">Open Sans</p>

            <p className="researchtree-type-weights">
              <span>Light</span>
              <span>Regular</span>
              <span>Bold</span>
              <span>Extra Bold</span>
            </p>

            <p className="researchtree-type-alphabet">
              Aa Bb Cc Dd Ee &nbsp; Ff Gg Hh Ii Jj Kk Ll Mm
              <br />
              Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz
            </p>
          </div>
        </div>

        <div className="researchtree-type-scale-list">
          <div className="researchtree-type-scale-row">
            <span className="researchtree-type-size">7.75rem / 124px</span>
            <span className="researchtree-type-sample researchtree-type-sample--one">
              A Visual Type Scale
            </span>
          </div>

          <div className="researchtree-type-scale-row">
            <span className="researchtree-type-size">4.75rem / 76px</span>
            <span className="researchtree-type-sample researchtree-type-sample--two">
              A Visual Type Scale
            </span>
          </div>

          <div className="researchtree-type-scale-row">
            <span className="researchtree-type-size">2.375rem / 38px</span>
            <span className="researchtree-type-sample researchtree-type-sample--three">
              A Visual Type Scale
            </span>
          </div>

          <div className="researchtree-type-scale-row">
            <span className="researchtree-type-size">2.1875rem / 35px</span>
            <span className="researchtree-type-sample researchtree-type-sample--four">
              A Visual Type Scale
            </span>
          </div>

          <div className="researchtree-type-scale-row">
            <span className="researchtree-type-size">1.875rem / 30px</span>
            <span className="researchtree-type-sample researchtree-type-sample--five">
              A Visual Type Scale
            </span>
          </div>
        </div>
      </div>

      <div className="researchtree-color-palette" aria-label="ResearchTree color palette">
        <div className="researchtree-color-card">
          <div
            className="researchtree-color-swatch researchtree-color-swatch--green"
            aria-hidden="true"
          />
          <p className="researchtree-color-name">Primary Green</p>
          <p className="researchtree-color-value">#0BF677</p>
        </div>

        <div className="researchtree-color-card">
          <div
            className="researchtree-color-swatch researchtree-color-swatch--white"
            aria-hidden="true"
          />
          <p className="researchtree-color-name">Pure White</p>
          <p className="researchtree-color-value">#FFFFFF</p>
        </div>

        <div className="researchtree-color-card">
          <div
            className="researchtree-color-swatch researchtree-color-swatch--dark"
            aria-hidden="true"
          />
          <p className="researchtree-color-name">Dark Charcoal</p>
          <p className="researchtree-color-value">#1E1E1E</p>
        </div>

        <div className="researchtree-color-card">
          <div
            className="researchtree-color-swatch researchtree-color-swatch--grey"
            aria-hidden="true"
          />
          <p className="researchtree-color-name">Neutral Grey</p>
          <p className="researchtree-color-value">#686868</p>
        </div>
      </div>
    </div>

    {/* Three key interface highlights */}

    <div className="researchtree-feature-stack">
      <div
        className="researchtree-feature-row researchtree-scroll-reveal"
        data-scroll-reveal="true"
      >
        <img
          className="researchtree-feature-image"
          src="/projects/researchtree/media/laptop-1.png"
          alt="ResearchTree manuscript discovery interface on a laptop"
          loading="lazy"
        />

        <div className="researchtree-feature-copy">
          <h2 className="researchtree-feature-title">
            AI-Assisted Discovery
          </h2>

          <p className="researchtree-feature-description">
            Helping students find related research
            <br />
            before proposing their own.
          </p>
        </div>
      </div>

      <div
        className="researchtree-feature-row researchtree-feature-row--reverse researchtree-scroll-reveal"
        data-scroll-reveal="true"
      >
        <div className="researchtree-feature-copy">
          <h2 className="researchtree-feature-title">
            Manuscript Workspace
          </h2>

          <p className="researchtree-feature-description">
            Giving students one place to track and
            <br />
            manage their research.
          </p>
        </div>

        <img
          className="researchtree-feature-image"
          src="/projects/researchtree/media/laptop-2.png"
          alt="ResearchTree manuscript workspace on a laptop"
          loading="lazy"
        />
      </div>

      <div
        className="researchtree-feature-row researchtree-scroll-reveal"
        data-scroll-reveal="true"
      >
        <img
          className="researchtree-feature-image"
          src="/projects/researchtree/media/laptop-3.png"
          alt="ResearchTree role-based overview dashboard on a laptop"
          loading="lazy"
        />

        <div className="researchtree-feature-copy">
          <h2 className="researchtree-feature-title">
            Role-Based Overview
          </h2>

          <p className="researchtree-feature-description">
            Turning a complex research process into
            <br />
            one clear dashboard.
          </p>
        </div>
      </div>
    </div>

    {/* Final interface gallery */}

    <div
      className="researchtree-final-screen-grid researchtree-scroll-reveal"
      data-scroll-reveal="true"
      aria-label="ResearchTree final interface screens"
    >
      <img
        className="researchtree-final-screen-image"
        src="/projects/researchtree/media/img-d1.png"
        alt="ResearchTree analytics interface"
        loading="lazy"
      />
      <img
        className="researchtree-final-screen-image"
        src="/projects/researchtree/media/img-d2.png"
        alt="ResearchTree adviser student-management interface"
        loading="lazy"
      />
      <img
        className="researchtree-final-screen-image"
        src="/projects/researchtree/media/img-d3.png"
        alt="ResearchTree title-proposal interface"
        loading="lazy"
      />
      <img
        className="researchtree-final-screen-image"
        src="/projects/researchtree/media/img-d4.png"
        alt="ResearchTree candidate-for-defense interface"
        loading="lazy"
      />
      <img
        className="researchtree-final-screen-image"
        src="/projects/researchtree/media/img-d5.png"
        alt="ResearchTree collaborative manuscript editor"
        loading="lazy"
      />
      <img
        className="researchtree-final-screen-image"
        src="/projects/researchtree/media/img-d6.png"
        alt="ResearchTree grading interface"
        loading="lazy"
      />
    </div>

    {/* 05 — Coding & Development */}

    <section
      className="researchtree-development researchtree-scroll-reveal"
      data-scroll-reveal="true"
      aria-labelledby="researchtree-development-title"
    >
      <p className="researchtree-development-step">
        <span className="researchtree-step-number">05</span>
        <span className="researchtree-step-divider" aria-hidden="true" />
        <span className="researchtree-step-label">Coding &amp; Development</span>
      </p>

      <h2
        className="researchtree-development-title"
        id="researchtree-development-title"
      >
        Turning ResearchTree from
        <br />
        design to code.
      </h2>

      <div className="researchtree-development-gallery">
        <img
          className="researchtree-development-image"
          src="/projects/researchtree/media/img-e1.png"
          alt="ResearchTree interface implementation and code"
          loading="lazy"
        />
        <img
          className="researchtree-development-image"
          src="/projects/researchtree/media/img-e2.png"
          alt="ResearchTree analytics interface implementation"
          loading="lazy"
        />
      </div>

      <div className="researchtree-development-copy">
        <p className="researchtree-development-paragraph">
          After finalizing the core workflows in Figma, I translated the
          interface into reusable components using React, Vite, and Tailwind
          CSS.
        </p>

        <p className="researchtree-development-paragraph">
          I also supported API integration, tested endpoints through Postman,
          assisted with selected backend tasks, and reviewed the implemented
          <br className="researchtree-development-break" />{" "}
          screens for usability and design consistency.
        </p>

        <p className="researchtree-development-list-title">
          The project used:
        </p>

        <ul className="researchtree-development-list">
          <li>React.js, Vite, and Tailwind CSS for the front end</li>
          <li>Node.js, Express, and TypeScript for the backend</li>
          <li>MongoDB for the database</li>
          <li>Postman for API testing</li>
          <li>CKEditor for manuscript editing and feedback</li>
          <li>PDF integration for document handling</li>
          <li>
            Google Natural Language Processing for search and adviser
            recommendations
          </li>
          <li>GitHub for code collaboration and version control</li>
        </ul>
      </div>

      <div className="researchtree-development-gallery researchtree-development-gallery--closing">
        <img
          className="researchtree-development-image"
          src="/projects/researchtree/media/img-e3.png"
          alt="Using ChatGPT while developing ResearchTree"
          loading="lazy"
        />
        <img
          className="researchtree-development-image"
          src="/projects/researchtree/media/img-e4.png"
          alt="ResearchTree development team collaborating through code"
          loading="lazy"
        />
      </div>

      <div className="researchtree-development-copy researchtree-development-copy--closing">
        <p className="researchtree-development-paragraph">
          I used ChatGPT to understand errors, break down unfamiliar code,
          compare implementation approaches, and troubleshoot React and
          <br className="researchtree-development-break" />{" "}
          integration issues faster. It also helped me turn complex technical
          explanations into actionable steps that I could review with my
          teammates.
        </p>

        <p className="researchtree-development-paragraph">
          Through this process, I learned that the quality of AI output depends
          on the context and instructions I provide. Instead of copying
          solutions
          <br className="researchtree-development-break" />{" "}
          directly, I reviewed the logic, tested the behavior, and
          adjusted the code based on the actual system requirements.
        </p>

        <p className="researchtree-development-paragraph">
          AI helped reduce the time I spent being stuck, but collaboration,
          testing, and human judgment still determined what was appropriate for
          the
          <br className="researchtree-development-break" />{" "}
          final product.
        </p>
      </div>
    </section>
  </div>
</section>

</article>

</main>

);

}






