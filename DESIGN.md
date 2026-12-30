---
name: Satyaki Maitra Research
description: An editorial portfolio for readers coming from LinkedIn and research talks.
colors:
  paper: "#F6F3E9"
  text: "#162D25"
  muted: "#405449"
  primary: "#163A2C"
  highlight: "#E4EF8C"
  link: "#8C3024"
  figure-paper: "#FFFFFF"
typography:
  display:
    fontFamily: Barlow Condensed
    fontWeight: 700
    fontSize: 6.25rem
    lineHeight: 0.9
  display-desktop-min:
    fontSize: 3rem
  display-mobile-min:
    fontSize: 2.8rem
  display-mobile-max:
    fontSize: 4rem
  section-title-min:
    fontSize: 2.65rem
  section-title-max:
    fontSize: 4rem
  project-title-min:
    fontSize: 1.5rem
  project-title-max:
    fontSize: 2.25rem
  body:
    fontFamily: Instrument Sans Variable
    fontWeight: 400
    fontSize: 1rem
    lineHeight: 1.6
  lead:
    fontSize: 1.125rem
  link:
    fontSize: 0.9375rem
  note:
    fontSize: 0.875rem
spacing:
  gutter: 1.25rem
  section: 2.4rem
  reading-width: 73rem
rounded:
  square: 0px
components:
  masthead:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.paper}"
  masthead-title:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.highlight}"
  project-metadata:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted}"
  project-link:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.link}"
  project-figure:
    backgroundColor: "{colors.figure-paper}"
    rounded: "{rounded.square}"
  research-links:
    backgroundColor: "{colors.highlight}"
    textColor: "{colors.text}"
---

## Overview

The homepage should quickly establish whose work this is, show the two current contributions, and give readers a clear route to a paper, talk, or project. The personal introduction focuses on research. Dates, authorship, and collaborators belong near the work they describe.

## Colors

The forest masthead frames the author’s introduction and portrait. The citron surface groups research links. Warm paper carries the descriptions and gives the white figure panels a consistent edge. Brick red marks project links on paper. Section titles and dates carry the timeline in text.

## Typography

Use condensed display type for the name and section headings. Set the project titles, description, dates, and links in Instrument Sans. Use sentence case and a tight reading measure for prose. Type size and column placement establish hierarchy.

## Layout

The compact masthead pairs the author’s name and introduction with a portrait. Two featured entries align their titles, research figures, and summaries on desktop. Each title has the same type treatment and one direct action. On phones, each project reads as a complete entry. Put the 2025 CoppeliaSim project, including its figure, into a compact disclosure below the current work and resource links.

Use `#B9C3AF` for separators on paper and `#688676` on forest and citron surfaces. Keep figure edges square.

## Components

Use underlined links for papers, posters, code, and project pages. Link the featured images to their full sizes. Keep the captions close and distinguish a worked example from a flight photo or a result. The masthead navigation links to selected research, research links, and interests.
