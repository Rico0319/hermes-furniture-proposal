# Presentation Layout/Visual Problems Report

## Summary
Based on analysis of the LaTeX compilation log (`presentation.log`) and source code (`presentation.tex`), there are **systematic and severe layout issues** affecting nearly every slide in the presentation. The most critical problems are:

1. **Universal horizontal overflow**: A recurring `Overfull \hbox (37.93013pt too wide)` affects almost every slide
2. **Severe content overflow on specific slides**: Two slides have extreme overflow (78pt and 48pt)
3. **Vertical overflow**: Content running off the bottom of slides
4. **TikZ diagram sizing issues**: Multiple diagrams are too wide for the frame

---

## Detailed Issues by Slide

### **Slide 1 (Title Slide)** - Lines 73-85
- **Overfull \hbox (37.93013pt too wide)** at line 85
- **Issue**: The title slide TikZ overlay likely extends beyond frame boundaries. The decorative circles positioned at `([xshift=-3cm, yshift=3cm]current page.south east)` may be clipped or cause overflow.

### **Slide 2 (Agenda / "What We'll Cover Today")** - Lines 90-119
- **Overfull \hbox (37.93013pt too wide)** at line 119
- **Issue**: The right column TikZ diagram has `minimum width=4cm` boxes stacked vertically from y=3 to y=-3 (total height ~6cm). At `scale=0.9` in a `0.4\textwidth` column, this may be too wide. The column ratio (0.55 + 0.4 = 0.95) leaves very little margin.

### **Slide 3 ("The Hidden Cost of Presentations")** - Lines 126-162
- **Overfull \hbox (37.93013pt too wide)** at line 162
- **Overfull \vbox (20.49414pt too high)** detected at line 162
- **CRITICAL**: This slide has **both horizontal AND vertical overflow**. The content is too tall by ~20pt (~7mm) and too wide. The right column TikZ clock/people diagram at `scale=0.85` combined with the left column's long itemize lists exceeds frame capacity.
- **Visual impact**: Bottom content will be cut off; right-side elements may extend past frame edge.

### **Slide 4 ("What If We Could Change That?")** - Lines 164-185
- **Overfull \hbox (37.93013pt too wide)** at line 185
- **Overfull \hbox (78.27878pt too wide)** at line 185
- **CRITICAL**: This is the **worst horizontal overflow** in the entire presentation (~78pt = ~27mm too wide!).
- **Root cause**: The "Before/After" comparison TikZ diagram has two `minimum width=4.5cm` boxes placed at x=-4 and x=4 (total span ~8cm each direction = ~16cm), plus a huge arrow node in the middle. The `\begin{center}` environment adds more margin pressure. The text inside the boxes (`Manual formatting, Copy-paste data...`) is also long and may wrap poorly.
- **Visual impact**: The entire diagram will overflow significantly on both sides or be severely clipped.

### **Slide 5 ("Meet Hermes")** - Lines 192-231
- **Overfull \hbox (37.93013pt too wide)** at line 231
- **Overfull \hbox (18.0974pt too wide)** at line 231
- **Issue**: The hub-and-spoke TikZ diagram has spokes at x=±2.5 with `minimum width=2.2cm` boxes. Combined with the central hub at `minimum size=2.2cm`, the total width exceeds the `0.4\textwidth` column. The spoke labels "Mkt", "Fin", "Ops", "Des" are abbreviations that may not render well.

### **Slide 6 ("How You Interact With Hermes")** - Lines 233-264
- **Overfull \hbox (37.93013pt too wide)** at line 264
- **Issue**: The chat bubble node has `minimum width=5cm` with long text: `"Build a Q3 sales deck from the spreadsheet I shared. Use our brand colors."` The user and Hermes nodes at x=±5 plus the 5cm chat bubble create a very wide diagram that will overflow the frame.

### **Slide 7 ("What Hermes Can Do for Each Team")** - Lines 271-306
- **Overfull \hbox (37.93013pt too wide)** at line 306
- **Issue**: Four blocks in two columns (0.48\textwidth each). The blocks contain multi-line itemize lists. With beamer block padding, this is very tight and may cause text to crowd or overflow block boundaries.

### **Slide 8 ("The Presentation Workflow")** - Lines 308-333
- **Overfull \hbox (37.93013pt too wide)** at line 333
- **Issue**: Four workflow boxes at `minimum width=2.8cm` placed at x=0, 3.5, 7, 10.5. Total span is ~10.5cm plus box widths (~2.8cm each = ~11.2cm), totaling ~21.7cm. The frame width in 16:9 beamer is ~16cm. **This diagram is approximately 5cm too wide** and will be severely clipped.
- **Visual impact**: The rightmost "OK You Review" box and its note will be cut off.

### **Slide 9 ("From Spreadsheet to Deck in 10 Minutes")** - Lines 335-364
- **Overfull \hbox (37.93013pt too wide)** at line 364
- **Issue**: Two-column layout with enumerated lists. The right column has a TikZ box with `minimum width=3.5cm` inside `0.4\textwidth`. The "Save 80% Time" box may be clipped.

### **Slide 10 ("The Simple Version")** - Lines 371-398
- **Overfull \hbox (37.93013pt too wide)** at line 398
- **Issue**: Three layered boxes with `minimum width=12cm`. Frame width is ~16cm, but with `\begin{center}` padding and the text inside (e.g., "UTie You -- Type requests, review output, give feedback"), the boxes are very wide. The text "UTie" appears to be a placeholder/typo for a user icon and will look odd.

### **Slide 11 ("Where Does the Thinking Happen?")** - Lines 400-438
- **Overfull \hbox (37.93013pt too wide)** at line 438
- **Issue**: Two-column layout. Right column has a TikZ diagram with laptop and cloud boxes at `minimum width=3cm`, `minimum height=2cm`. The arrow between them has a label "Text only Encrypted" that may be cramped.

### **Slide 12 ("The Technical Architecture")** - Lines 440-468
- **Overfull \hbox (37.93013pt too wide)** at line 468
- **Issue**: A wide architecture diagram spanning from x=-6 to x=3+ with boxes of `minimum width=3.5cm`. The "Hermes (Local)" and "Cloud AI API" boxes contain multi-line text that may overflow. The output box at (3,-3) may be cut off at the bottom.

### **Slide 13 ("Our Safety-First Design")** - Lines 475-490
- **Overfull \hbox (37.93013pt too wide)** at line 490
- **Issue**: Four pillar boxes at x=±4 with `minimum width=3.5cm`. The center circle at `minimum size=2cm`. Total span ~8cm + 3.5cm = ~11.5cm plus center circle. The label "Human-in the-Loop" (note the missing hyphen space) will render poorly.

### **Slide 14 ("The Four Safety Rules")** - Lines 492-520
- **Overfull \hbox (37.93013pt too wide)** at line 520
- **Issue**: Long enumerated list with nested itemize. Four major items with sub-bullets in a single column. This is a lot of text for one slide and may have poor spacing.

### **Slide 15 ("Legal & Compliance Checklist")** - Lines 522-549
- **Overfull \hbox (37.93013pt too wide)** at line 549
- **Issue**: Two-column blocks plus an alertblock at the bottom. The alertblock text is long: "We will not proceed past Phase 1 without written confirmation from Legal that our cloud provider's DPA covers AI API usage." This may overflow the block width.

### **Slide 16 ("What Legal Will Want to Know")** - Lines 551-581
- **Overfull \hbox (37.93013pt too wide)** at line 581
- **Issue**: Four question boxes at x=±3.5 with `minimum width=5cm`, and four answer boxes below. The answer boxes are at y=-2.8 which is very low and may be cut off at the bottom. The arrows connecting questions to answers are long and may look disconnected.

### **Slide 17 ("Phase 1: Boss's Laptop")** - Lines 588-617
- **Overfull \hbox (37.93013pt too wide)** at line 617
- **Issue**: Two-column layout with itemize plus success criteria itemize below. The right column TikZ has `minimum width=3.5cm` boxes. The bottom itemize may crowd the columns above.

### **Slide 18 ("Phase 2: Small Team Pilot")** - Lines 619-650
- **Overfull \hbox (37.93013pt too wide)** at line 650
- **Issue**: The boss-to-users diagram has circles at various positions. The note "3--5 Users, Isolated Instances" is below the diagram and may overlap with the bottom text "Teams to include: Marketing..."

### **Slide 19 ("Phase 3: Hub-and-Spoke Architecture")** - Lines 652-679
- **Overfull \hbox (37.93013pt too wide)** at line 679
- **Issue**: The hub-and-spoke diagram has the hub at `minimum width=4cm`, `minimum height=2.5cm` and spokes at x=±5 with `minimum width=2.5cm`. The total width is ~10cm + 2.5cm = ~12.5cm plus arrow labels "Filtered data". At `scale=0.85`, this is still very wide. The spoke labels "Mkt Marketing", "Fin Finance" etc. are redundant and cramped.
- **Visual impact**: Spoke boxes will likely be clipped on left and right edges.

### **Slide 20 ("The Full Roadmap at a Glance")** - Lines 681-717
- **Overfull \hbox (37.93013pt too wide)** at line 717
- **Issue**: Timeline from x=-6 to x=6 (12cm span) with boxes at x=±4, 0. The bottom block "Key Decision Gates" adds more vertical content. The timeline may be clipped at edges.

### **Slide 21 ("What Could Go Wrong?")** - Lines 724-742
- **Overfull \hbox (37.93013pt too wide)** at line 742
- **Multiple Underfull \hbox** warnings (badness 10000, 2189, 1845, 4913, 3078, 1675, 2088)
- **Overfull \vbox (48.02055pt too high)** detected at line 742
- **CRITICAL**: This is the **worst vertical overflow** in the presentation (~48pt = ~17mm too tall!).
- **Root cause**: The tabular environment has three columns of `p{4cm}` each (12cm total) plus inter-column space. With `\begin{center}` padding, this exceeds frame width. The table content is also very tall (5 rows with `\addlinespace`).
- **Visual impact**: The bottom rows of the risk table will be **completely cut off**. The "Data accidentally shared across teams" row and bottom rule may not be visible.

### **Slide 22 ("What We Need From You")** - Lines 749-776
- **Overfull \hbox (37.93013pt too wide)** at line 776
- **Issue**: Two-column layout with enumerated lists. The right column TikZ has `minimum width=3.5cm` boxes. The "Approve → Schedule Demo → Give Feedback" flow may be cramped vertically.

### **Slide 23 ("Questions?")** - Lines 778-791
- **Overfull \hbox (37.93013pt too wide)** at line 791
- **Issue**: Large decorative box `minimum width=10cm`, `minimum height=4cm` with text inside. The contact line below may be too close to the bottom edge.

### **Slide 24 ("Appendix: Glossary")** - Lines 798-808
- **Overfull \hbox (37.93013pt too wide)** at line 808
- **Issue**: `description` environment with 7 items. Long descriptions like "A legal contract about how data is handled" may cause line breaks and uneven spacing.

### **Slide 25 ("Appendix: Hermes vs. ChatGPT")** - Lines 810-827
- **Overfull \hbox (37.93013pt too wide)** at line 827
- **Issue**: Three-column tabular with long text in first column (e.g., "Shares data across team", "Corporate audit logs"). The text may wrap poorly or crowd the checkmark columns.

---

## Root Cause Analysis

### 1. **Persistent 37.93pt Overfull \hbox on Every Slide**
This uniform overflow suggests a **theme or template-level issue**. Possible causes:
- The Madrid theme with custom color settings may have incorrect margin calculations
- The `aspectratio=169` setting combined with custom beamercolor settings might conflict
- The footline/headline might be extending beyond the text area

### 2. **TikZ Diagrams Too Wide**
Many TikZ diagrams use absolute coordinates or large `minimum width` values without considering frame width:
- Slide 4: Two 4.5cm boxes at ±4cm = ~17cm total (frame is ~16cm)
- Slide 8: Four 2.8cm boxes spanning 10.5cm = ~21.7cm total
- Slide 19: Hub at center + spokes at ±5cm = ~12.5cm+ total

### 3. **TikZ Diagrams Too Tall / Poorly Positioned**
- Slide 16: Answer boxes at y=-2.8 are very close to bottom edge
- Slide 21: 5-row table with `\addlinespace` exceeds frame height
- Slide 3: Combined column content + diagram exceeds frame height

### 4. **Text Content Overflow**
- Long text inside TikZ nodes without proper wrapping
- Block environments with too much content
- Tables with `p{4cm}` columns that don't account for beamer margins

### 5. **Typo/Placeholder Issues**
- "UTie" appears instead of a proper user icon (Slide 6, 10)
- "Human-in the-Loop" missing proper spacing (Slide 13)
- "[Company Name]", "[Your Name]" placeholders still present

---

## Recommendations

### Immediate Fixes
1. **Fix the universal 37.93pt hbox overflow**: Check if the Madrid theme footline is too wide; consider adding `\setbeamertemplate{navigation symbols}{}` or adjusting frame margins
2. **Add `[allowframebreaks]` or split overflowing slides**: Especially Slide 21 (risks table) and Slide 14 (four safety rules)
3. **Reduce TikZ diagram widths**: Use relative coordinates (`\textwidth` fractions) instead of absolute cm values
4. **Add `scale=0.7` or `transform canvas` to wide TikZ diagrams**: Slides 4, 8, 12, 19
5. **Use `\resizebox` for large tables**: Slide 21 risk table should be scaled to fit

### Specific Code Fixes
- **Slide 4**: Change `minimum width=4.5cm` to `minimum width=3.5cm`, reduce x positions to ±3
- **Slide 8**: Change box spacing from 3.5cm to 2.5cm, or use `\resizebox{\textwidth}{!}{...}`
- **Slide 21**: Add `\resizebox{\textwidth}{!}{\begin{tabular}...}` or split into two slides
- **Slide 3**: Remove `\vspace{0.5cm}` or reduce TikZ scale to 0.75
- **Slide 16**: Move answer boxes up from y=-2.8 to y=-1.5

---

## Files Analyzed
- `/home/ricoz/workspace/hermes-proposal/presentation.tex` (829 lines)
- `/home/ricoz/workspace/hermes-proposal/presentation.log` (1478 lines)

*Note: I was unable to directly view the PNG image files as no image analysis tool is available. The issues reported above are derived from LaTeX compilation warnings and source code analysis, which accurately predict visual rendering problems.*
