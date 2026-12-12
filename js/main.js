/* Datta Kare Associates, home page behaviour.
   All content lives in the data blocks below: SLIDES (hero), CATEGORIES (portfolio).
   Drawing kinds: tower, stepped, school, market, health, civic, bridge, frame. */
(function () {
'use strict';
var AUTOPLAY_SECONDS = 5;

var DRAW = {
 "tower": "<svg viewBox=\"0 0 640 520\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\" style=\"position:absolute;top:0;left:0;width:100%;height:100%\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><rect x=\"210\" y=\"80\" width=\"220\" height=\"390\" fill=\"rgba(255,255,255,0.05)\"></rect><path d=\"M210 119H430M210 158H430M210 197H430M210 236H430M210 275H430M210 314H430M210 353H430M210 392H430M210 431H430\"></path><path d=\"M265 80V470M320 80V470M375 80V470\"></path><path d=\"M198 119H442M198 197H442M198 275H442M198 353H442M198 431H442\" stroke-width=\"2.2\"></path><rect x=\"120\" y=\"410\" width=\"400\" height=\"60\" fill=\"rgba(255,255,255,0.05)\"></rect><path d=\"M177 410V470M234 410V470M291 410V470M349 410V470M406 410V470M463 410V470\"></path><rect x=\"430\" y=\"300\" width=\"110\" height=\"110\" fill=\"rgba(255,255,255,0.05)\"></rect><path d=\"M430 334H540M430 368H540M430 402H540\"></path><path d=\"M320 80V34M306 50H334M311 64H329\"></path><path d=\"M0 470H640\" stroke-width=\"2.5\"></path><path d=\"M8 470l-9 13M22 470l-9 13M36 470l-9 13M50 470l-9 13M64 470l-9 13M78 470l-9 13M92 470l-9 13M106 470l-9 13M120 470l-9 13M134 470l-9 13M148 470l-9 13M162 470l-9 13M176 470l-9 13M190 470l-9 13M204 470l-9 13M218 470l-9 13M232 470l-9 13M246 470l-9 13M260 470l-9 13M274 470l-9 13M288 470l-9 13M302 470l-9 13M316 470l-9 13M330 470l-9 13M344 470l-9 13M358 470l-9 13M372 470l-9 13M386 470l-9 13M400 470l-9 13M414 470l-9 13M428 470l-9 13M442 470l-9 13M456 470l-9 13M470 470l-9 13M484 470l-9 13M498 470l-9 13M512 470l-9 13M526 470l-9 13M540 470l-9 13M554 470l-9 13M568 470l-9 13M582 470l-9 13M596 470l-9 13M610 470l-9 13M624 470l-9 13M638 470l-9 13\" stroke-opacity=\"0.35\" stroke-width=\"1\"></path><text x=\"14\" y=\"462\" fill=\"#9CC4F5\" stroke=\"none\" font-size=\"11\" font-family=\"IBM Plex Mono, monospace\" letter-spacing=\"1\">\u00b10.00</text><path d=\"M210 500H430M210 494v12M430 494v12\" stroke=\"#8FC0FF\" stroke-width=\"1\"></path></svg>",
 "stepped": "<svg viewBox=\"0 0 640 520\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\" style=\"position:absolute;top:0;left:0;width:100%;height:100%\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><rect x=\"150\" y=\"360\" width=\"340\" height=\"110\" fill=\"rgba(255,255,255,0.05)\"></rect><path d=\"M150 397H490M150 434H490\"></path><path d=\"M192 360V470M235 360V470M278 360V470M320 360V470M362 360V470M405 360V470M448 360V470\"></path><rect x=\"200\" y=\"250\" width=\"240\" height=\"110\" fill=\"rgba(255,255,255,0.05)\"></rect><path d=\"M200 287H440M200 324H440\"></path><path d=\"M240 250V360M280 250V360M320 250V360M360 250V360M400 250V360\"></path><rect x=\"250\" y=\"150\" width=\"140\" height=\"100\" fill=\"rgba(255,255,255,0.05)\"></rect><path d=\"M250 183H390M250 216H390\"></path><path d=\"M285 150V250M320 150V250M355 150V250\"></path><path d=\"M240 150H400M320 150V104M308 118H332\"></path><path d=\"M120 360H520\" stroke-width=\"2.2\"></path><path d=\"M0 470H640\" stroke-width=\"2.5\"></path><path d=\"M8 470l-9 13M22 470l-9 13M36 470l-9 13M50 470l-9 13M64 470l-9 13M78 470l-9 13M92 470l-9 13M106 470l-9 13M120 470l-9 13M134 470l-9 13M148 470l-9 13M162 470l-9 13M176 470l-9 13M190 470l-9 13M204 470l-9 13M218 470l-9 13M232 470l-9 13M246 470l-9 13M260 470l-9 13M274 470l-9 13M288 470l-9 13M302 470l-9 13M316 470l-9 13M330 470l-9 13M344 470l-9 13M358 470l-9 13M372 470l-9 13M386 470l-9 13M400 470l-9 13M414 470l-9 13M428 470l-9 13M442 470l-9 13M456 470l-9 13M470 470l-9 13M484 470l-9 13M498 470l-9 13M512 470l-9 13M526 470l-9 13M540 470l-9 13M554 470l-9 13M568 470l-9 13M582 470l-9 13M596 470l-9 13M610 470l-9 13M624 470l-9 13M638 470l-9 13\" stroke-opacity=\"0.35\" stroke-width=\"1\"></path><text x=\"14\" y=\"462\" fill=\"#9CC4F5\" stroke=\"none\" font-size=\"11\" font-family=\"IBM Plex Mono, monospace\" letter-spacing=\"1\">\u00b10.00</text><path d=\"M150 500H490M150 494v12M490 494v12\" stroke=\"#8FC0FF\" stroke-width=\"1\"></path></svg>",
 "school": "<svg viewBox=\"0 0 640 520\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\" style=\"position:absolute;top:0;left:0;width:100%;height:100%\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><rect x=\"90\" y=\"340\" width=\"460\" height=\"130\" fill=\"rgba(255,255,255,0.05)\"></rect><path d=\"M80 340L320 250L560 340Z\" fill=\"rgba(255,255,255,0.05)\"></path><path d=\"M90 400H550\"></path><path d=\"M141 340V470M192 340V470M243 340V470M294 340V470M346 340V470M397 340V470M448 340V470M499 340V470\"></path><rect x=\"290\" y=\"400\" width=\"60\" height=\"70\" fill=\"rgba(255,255,255,0.05)\"></rect><path d=\"M320 400V470\"></path><path d=\"M320 250V196M320 200l30 10-30 10\"></path><path d=\"M0 470H640\" stroke-width=\"2.5\"></path><path d=\"M8 470l-9 13M22 470l-9 13M36 470l-9 13M50 470l-9 13M64 470l-9 13M78 470l-9 13M92 470l-9 13M106 470l-9 13M120 470l-9 13M134 470l-9 13M148 470l-9 13M162 470l-9 13M176 470l-9 13M190 470l-9 13M204 470l-9 13M218 470l-9 13M232 470l-9 13M246 470l-9 13M260 470l-9 13M274 470l-9 13M288 470l-9 13M302 470l-9 13M316 470l-9 13M330 470l-9 13M344 470l-9 13M358 470l-9 13M372 470l-9 13M386 470l-9 13M400 470l-9 13M414 470l-9 13M428 470l-9 13M442 470l-9 13M456 470l-9 13M470 470l-9 13M484 470l-9 13M498 470l-9 13M512 470l-9 13M526 470l-9 13M540 470l-9 13M554 470l-9 13M568 470l-9 13M582 470l-9 13M596 470l-9 13M610 470l-9 13M624 470l-9 13M638 470l-9 13\" stroke-opacity=\"0.35\" stroke-width=\"1\"></path><text x=\"14\" y=\"462\" fill=\"#9CC4F5\" stroke=\"none\" font-size=\"11\" font-family=\"IBM Plex Mono, monospace\" letter-spacing=\"1\">\u00b10.00</text><path d=\"M90 500H550M90 494v12M550 494v12\" stroke=\"#8FC0FF\" stroke-width=\"1\"></path></svg>",
 "market": "<svg viewBox=\"0 0 640 520\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\" style=\"position:absolute;top:0;left:0;width:100%;height:100%\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><path d=\"M90 470V340l60-70 60 70 60-70 60 70 60-70 60 70 60-70 60 70V470Z\" fill=\"rgba(255,255,255,0.05)\"></path><path d=\"M90 340H570M90 400H570\"></path><path d=\"M150 340V470M210 340V470M270 340V470M330 340V470M390 340V470M450 340V470M510 340V470\"></path><rect x=\"110\" y=\"425\" width=\"40\" height=\"45\"></rect><rect x=\"170\" y=\"425\" width=\"40\" height=\"45\"></rect><rect x=\"230\" y=\"425\" width=\"40\" height=\"45\"></rect><rect x=\"290\" y=\"425\" width=\"40\" height=\"45\"></rect><rect x=\"350\" y=\"425\" width=\"40\" height=\"45\"></rect><rect x=\"410\" y=\"425\" width=\"40\" height=\"45\"></rect><rect x=\"470\" y=\"425\" width=\"40\" height=\"45\"></rect><rect x=\"530\" y=\"425\" width=\"40\" height=\"45\"></rect><path d=\"M0 470H640\" stroke-width=\"2.5\"></path><path d=\"M8 470l-9 13M22 470l-9 13M36 470l-9 13M50 470l-9 13M64 470l-9 13M78 470l-9 13M92 470l-9 13M106 470l-9 13M120 470l-9 13M134 470l-9 13M148 470l-9 13M162 470l-9 13M176 470l-9 13M190 470l-9 13M204 470l-9 13M218 470l-9 13M232 470l-9 13M246 470l-9 13M260 470l-9 13M274 470l-9 13M288 470l-9 13M302 470l-9 13M316 470l-9 13M330 470l-9 13M344 470l-9 13M358 470l-9 13M372 470l-9 13M386 470l-9 13M400 470l-9 13M414 470l-9 13M428 470l-9 13M442 470l-9 13M456 470l-9 13M470 470l-9 13M484 470l-9 13M498 470l-9 13M512 470l-9 13M526 470l-9 13M540 470l-9 13M554 470l-9 13M568 470l-9 13M582 470l-9 13M596 470l-9 13M610 470l-9 13M624 470l-9 13M638 470l-9 13\" stroke-opacity=\"0.35\" stroke-width=\"1\"></path><text x=\"14\" y=\"462\" fill=\"#9CC4F5\" stroke=\"none\" font-size=\"11\" font-family=\"IBM Plex Mono, monospace\" letter-spacing=\"1\">\u00b10.00</text><path d=\"M90 500H570M90 494v12M570 494v12\" stroke=\"#8FC0FF\" stroke-width=\"1\"></path></svg>",
 "health": "<svg viewBox=\"0 0 640 520\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\" style=\"position:absolute;top:0;left:0;width:100%;height:100%\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><rect x=\"90\" y=\"360\" width=\"460\" height=\"110\" fill=\"rgba(255,255,255,0.05)\"></rect><rect x=\"230\" y=\"250\" width=\"180\" height=\"110\" fill=\"rgba(255,255,255,0.05)\"></rect><path d=\"M90 415H550\"></path><path d=\"M141 360V470M192 360V470M243 360V470M294 360V470M346 360V470M397 360V470M448 360V470M499 360V470\"></path><path d=\"M310 270v58M290 296h40\" stroke-width=\"3\"></path><path d=\"M240 300H400M240 330H400\"></path><rect x=\"270\" y=\"420\" width=\"100\" height=\"50\" fill=\"rgba(255,255,255,0.05)\"></rect><path d=\"M270 420h100\" stroke-width=\"2.2\"></path><path d=\"M250 360V470M390 360V470\" stroke-opacity=\"0.4\"></path><path d=\"M0 470H640\" stroke-width=\"2.5\"></path><path d=\"M8 470l-9 13M22 470l-9 13M36 470l-9 13M50 470l-9 13M64 470l-9 13M78 470l-9 13M92 470l-9 13M106 470l-9 13M120 470l-9 13M134 470l-9 13M148 470l-9 13M162 470l-9 13M176 470l-9 13M190 470l-9 13M204 470l-9 13M218 470l-9 13M232 470l-9 13M246 470l-9 13M260 470l-9 13M274 470l-9 13M288 470l-9 13M302 470l-9 13M316 470l-9 13M330 470l-9 13M344 470l-9 13M358 470l-9 13M372 470l-9 13M386 470l-9 13M400 470l-9 13M414 470l-9 13M428 470l-9 13M442 470l-9 13M456 470l-9 13M470 470l-9 13M484 470l-9 13M498 470l-9 13M512 470l-9 13M526 470l-9 13M540 470l-9 13M554 470l-9 13M568 470l-9 13M582 470l-9 13M596 470l-9 13M610 470l-9 13M624 470l-9 13M638 470l-9 13\" stroke-opacity=\"0.35\" stroke-width=\"1\"></path><text x=\"14\" y=\"462\" fill=\"#9CC4F5\" stroke=\"none\" font-size=\"11\" font-family=\"IBM Plex Mono, monospace\" letter-spacing=\"1\">\u00b10.00</text><path d=\"M90 500H550M90 494v12M550 494v12\" stroke=\"#8FC0FF\" stroke-width=\"1\"></path></svg>",
 "civic": "<svg viewBox=\"0 0 640 520\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\" style=\"position:absolute;top:0;left:0;width:100%;height:100%\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><path d=\"M120 300L320 220L520 300Z\" fill=\"rgba(255,255,255,0.05)\"></path><rect x=\"120\" y=\"300\" width=\"400\" height=\"22\" fill=\"rgba(255,255,255,0.05)\"></rect><rect x=\"142\" y=\"322\" width=\"16\" height=\"118\"></rect><rect x=\"202\" y=\"322\" width=\"16\" height=\"118\"></rect><rect x=\"262\" y=\"322\" width=\"16\" height=\"118\"></rect><rect x=\"322\" y=\"322\" width=\"16\" height=\"118\"></rect><rect x=\"382\" y=\"322\" width=\"16\" height=\"118\"></rect><rect x=\"442\" y=\"322\" width=\"16\" height=\"118\"></rect><rect x=\"502\" y=\"322\" width=\"16\" height=\"118\"></rect><rect x=\"100\" y=\"440\" width=\"440\" height=\"15\" fill=\"rgba(255,255,255,0.05)\"></rect><rect x=\"80\" y=\"455\" width=\"480\" height=\"15\" fill=\"rgba(255,255,255,0.05)\"></rect><rect x=\"40\" y=\"350\" width=\"60\" height=\"120\" fill=\"rgba(255,255,255,0.05)\"></rect><rect x=\"540\" y=\"350\" width=\"60\" height=\"120\" fill=\"rgba(255,255,255,0.05)\"></rect><path d=\"M40 400H100M540 400H600\"></path><path d=\"M320 220V176M320 180l24 8-24 8\"></path><path d=\"M0 470H640\" stroke-width=\"2.5\"></path><path d=\"M8 470l-9 13M22 470l-9 13M36 470l-9 13M50 470l-9 13M64 470l-9 13M78 470l-9 13M92 470l-9 13M106 470l-9 13M120 470l-9 13M134 470l-9 13M148 470l-9 13M162 470l-9 13M176 470l-9 13M190 470l-9 13M204 470l-9 13M218 470l-9 13M232 470l-9 13M246 470l-9 13M260 470l-9 13M274 470l-9 13M288 470l-9 13M302 470l-9 13M316 470l-9 13M330 470l-9 13M344 470l-9 13M358 470l-9 13M372 470l-9 13M386 470l-9 13M400 470l-9 13M414 470l-9 13M428 470l-9 13M442 470l-9 13M456 470l-9 13M470 470l-9 13M484 470l-9 13M498 470l-9 13M512 470l-9 13M526 470l-9 13M540 470l-9 13M554 470l-9 13M568 470l-9 13M582 470l-9 13M596 470l-9 13M610 470l-9 13M624 470l-9 13M638 470l-9 13\" stroke-opacity=\"0.35\" stroke-width=\"1\"></path><text x=\"14\" y=\"462\" fill=\"#9CC4F5\" stroke=\"none\" font-size=\"11\" font-family=\"IBM Plex Mono, monospace\" letter-spacing=\"1\">\u00b10.00</text><path d=\"M100 500H540M100 494v12M540 494v12\" stroke=\"#8FC0FF\" stroke-width=\"1\"></path></svg>",
 "bridge": "<svg viewBox=\"0 0 640 520\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\" style=\"position:absolute;top:0;left:0;width:100%;height:100%\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><path d=\"M40 330H600M40 352H600\"></path><path d=\"M60 470Q150 350 240 470M240 470Q330 350 420 470M420 470Q510 350 600 470\"></path><path d=\"M60 352V470M240 352V470M420 352V470M600 352V470\"></path><path d=\"M70 330V352M110 330V352M150 330V352M190 330V352M230 330V352M270 330V352M310 330V352M350 330V352M390 330V352M430 330V352M470 330V352M510 330V352M550 330V352M590 330V352\"></path><path d=\"M40 330V300M600 330V300M40 300H100M600 300H540\"></path><path d=\"M0 470H640\" stroke-width=\"2.5\"></path><path d=\"M8 470l-9 13M22 470l-9 13M36 470l-9 13M50 470l-9 13M64 470l-9 13M78 470l-9 13M92 470l-9 13M106 470l-9 13M120 470l-9 13M134 470l-9 13M148 470l-9 13M162 470l-9 13M176 470l-9 13M190 470l-9 13M204 470l-9 13M218 470l-9 13M232 470l-9 13M246 470l-9 13M260 470l-9 13M274 470l-9 13M288 470l-9 13M302 470l-9 13M316 470l-9 13M330 470l-9 13M344 470l-9 13M358 470l-9 13M372 470l-9 13M386 470l-9 13M400 470l-9 13M414 470l-9 13M428 470l-9 13M442 470l-9 13M456 470l-9 13M470 470l-9 13M484 470l-9 13M498 470l-9 13M512 470l-9 13M526 470l-9 13M540 470l-9 13M554 470l-9 13M568 470l-9 13M582 470l-9 13M596 470l-9 13M610 470l-9 13M624 470l-9 13M638 470l-9 13\" stroke-opacity=\"0.35\" stroke-width=\"1\"></path><text x=\"14\" y=\"462\" fill=\"#9CC4F5\" stroke=\"none\" font-size=\"11\" font-family=\"IBM Plex Mono, monospace\" letter-spacing=\"1\">\u00b10.00</text><path d=\"M60 500H600M60 494v12M600 494v12\" stroke=\"#8FC0FF\" stroke-width=\"1\"></path></svg>",
 "frame": "<svg viewBox=\"0 0 640 520\" preserveAspectRatio=\"xMidYMax meet\" aria-hidden=\"true\" style=\"position:absolute;top:0;left:0;width:100%;height:100%\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><path d=\"M150 150V470\"></path><path d=\"M270 150V470\"></path><path d=\"M390 150V470\"></path><path d=\"M510 150V470\"></path><path d=\"M130 150H530\"></path><path d=\"M130 250H530\"></path><path d=\"M130 350H530\"></path><path d=\"M130 450H530\"></path><path d=\"M150 450L270 350M270 450L390 350\" stroke-opacity=\"0.45\"></path><path d=\"M0 470H640\" stroke-width=\"2.5\"></path><path d=\"M8 470l-9 13M22 470l-9 13M36 470l-9 13M50 470l-9 13M64 470l-9 13M78 470l-9 13M92 470l-9 13M106 470l-9 13M120 470l-9 13M134 470l-9 13M148 470l-9 13M162 470l-9 13M176 470l-9 13M190 470l-9 13M204 470l-9 13M218 470l-9 13M232 470l-9 13M246 470l-9 13M260 470l-9 13M274 470l-9 13M288 470l-9 13M302 470l-9 13M316 470l-9 13M330 470l-9 13M344 470l-9 13M358 470l-9 13M372 470l-9 13M386 470l-9 13M400 470l-9 13M414 470l-9 13M428 470l-9 13M442 470l-9 13M456 470l-9 13M470 470l-9 13M484 470l-9 13M498 470l-9 13M512 470l-9 13M526 470l-9 13M540 470l-9 13M554 470l-9 13M568 470l-9 13M582 470l-9 13M596 470l-9 13M610 470l-9 13M624 470l-9 13M638 470l-9 13\" stroke-opacity=\"0.35\" stroke-width=\"1\"></path><text x=\"14\" y=\"462\" fill=\"#9CC4F5\" stroke=\"none\" font-size=\"11\" font-family=\"IBM Plex Mono, monospace\" letter-spacing=\"1\">\u00b10.00</text><path d=\"M150 500H510M150 494v12M510 494v12\" stroke=\"#8FC0FF\" stroke-width=\"1\"></path></svg>"
};

/* HERO SLIDES: [project name, place, drawing kind] */
var SLIDES = [
 ['CD Picasso', 'Margao, Goa', 'tower'],
 ['Govt. High School', 'Bethoda, Ponda', 'school'],
 ['Vasco Fish Market', 'Vasco, Goa', 'market'],
 ['Primary Health Centre', 'Shiroda, Goa', 'health'],
 ['Sapana City', 'Margao, Goa', 'stepped'],
 ['CD Signature', 'Margao, Goa', 'tower'],
 ['CD Diva', 'Margao, Goa', 'stepped'],
 ['Community Health Centre', 'Bicholim, Goa', 'health'],
 ['Canacona Municipality', 'Canacona, Goa', 'civic']
];

/* PORTFOLIO CATEGORIES */
const P = (name, meta, brief) => ({ name, meta, brief });
const X = (n) => ({ name: '[ADD PROJECT]', place: '', kind: 'frame', ph: true });
const T = (name, place, kind) => ({ name, place, kind });
var CATEGORIES = [
{ label: 'Residential', title: 'Residential projects',
  text: 'Apartments, housing and residential developments where structure and layout are resolved together, so buildings are economical to build and age well.',
  tiles: [T('CD Picasso','Margao, Goa','tower'), T('CD Signature','Margao, Goa','tower'), T('Sapana City','Margao, Goa','stepped')],
  projects: [
   P('CD Picasso','Margao · 2024 · Commonwealth Developers','Structural and architectural design, completed in 2024.'),
   P('CD Signature','Margao · 2016 · Commonwealth Developers','Structural design, completed in 2016.'),
   P('CD Diva','Margao','[ADD PROJECT DETAILS]'),
   P('Sapana City','Margao · 2016 · Nanu Estates','Structural design, completed in 2016.') ] },
{ label: 'Commercial & Industrial', title: 'Commercial & industrial projects',
  text: 'Commercial buildings, industrial facilities and business premises engineered for efficient spans, flexible layouts and steady construction progress.',
  tiles: [T('IT Building','Verna, Goa','tower'), T('Factory Building','Ratnagiri','market'), T('Prefab Substation Room','Steel and PUF panel','school')],
  projects: [
   P('IT Building, Verna','Verna · 2014 · Panandiker Research Development','Structural design for a vertical expansion and remodelling of an existing IT building.'),
   P('Factory building','Ratnagiri · 2022 · Aquafoods','Project consultancy for an industrial factory building.'),
   P('Prefabricated substation room','10 m x 10 m footprint','Steel truss and PUF panel building designed to a tender scope of work.') ] },
{ label: 'Institutional & Public Buildings', title: 'Institutional & public buildings',
  text: 'Schools, administrative buildings and community facilities for government bodies, built to last and to budget. Several have earned recognition for concrete quality.',
  tiles: [T('Govt. High School','Bethoda, Ponda','school'), T('Ponda Sports Complex','Ponda, Goa','civic'), T('Community Hall','Karai, Shiroda','school')],
  projects: [
   P('Govt. High School, Bethoda','Ponda · 2014 · GSIDC','About 4,663 m² reconstruction. Structural, architectural and project management. Recognised by ICI-Goa and UltraTech for outstanding concrete structure.'),
   P('Ponda Sports Complex','Ponda · 2009 · IVRCL','About 1,998 m². Structural, architectural and project management consultancy.'),
   P('Guest house, Goa Shipyard Ltd','Vasco · 2017 to 2018 · GSL','About 1,581 m² guest house for visiting foreign specialists and training providers.'),
   P('Canacona Municipality','Canacona','[ADD PROJECT DETAILS]'),
   P('Sanjay School for Special Education','Curchorem · In progress','Under construction, about 55% complete, planned for February 2027.'),
   P('Community Hall at Karai','Shiroda · In progress','About 80% complete, planned for October 2026.'),
   P('Bogmalo Panchayat','Bogmalo · In progress','Reconstruction, about 75% complete, planned for November 2026.'),
   P('Guirdolim Panchayat','Guirdolim · In progress','At foundation stage, planned for December 2027.') ] },
{ label: 'Healthcare', title: 'Healthcare projects',
  text: 'Health centres, hospitals and healthcare facilities planned around patient flow, services and long service life. Several have earned recognition for concrete quality.',
  tiles: [T('Primary Health Centre','Shiroda, Goa','health'), T('Primary Health Centre','Bicholim, Goa','health'), T('AYUSH Hospital','Margao, Goa','health')],
  projects: [
   P('Primary Health Centre, Shiroda','Shiroda · 2016 · GSIDC','About 3,480 m². Structural, architectural and project management. Recognised by ICI-Goa and UltraTech for outstanding concrete structure.'),
   P('Primary Health Centre, Bicholim','Bicholim · 2009 to 2013 · GSIDC','About 3,521 m² health centre, with us as project consultant.'),
   P('Primary Health Centre, Navelim','Navelim · 2015 to 2017 · GSIDC','About 1,165 m² health centre, with us as project consultant.'),
   P('AYUSH Hospital, 50 beds','Margao · GSIDC','Structural, architectural and project management consultancy.') ] },
{ label: 'Infrastructure & Urban Development', title: 'Infrastructure & urban development',
  text: 'Public markets, bridges, land development, planning and related projects where load paths, durability and public use matter most.',
  tiles: [T('Vasco Fish Market','Vasco, Goa','market'), T('Municipal Market Complex','Quepem, Goa','market'), T('Truss Bridge','Goa WRD','bridge')],
  projects: [
   P('Vasco Fish Market','Vasco · 2022 · GSUDA','About 2,119 m². Structural, architectural and project management consultancy.'),
   P('Municipal Market Complex','Quepem · 2019 to 2020 · GSUDA','About 3,812 m² market complex for the Goa State Urban Development Agency.'),
   P('Canacona Fish Market','Canacona · GSUDA area','Newer fish market project where we serve as project consultant.'),
   P('Truss bridge for WRD Goa','2010 · Water Resources Department','Structural design of a steel truss bridge.'),
   P('[ADD LAND DEVELOPMENT OR PLANNING PROJECT]','[Location · Year · Client]','[Short description]') ] }
];

const G = (t, c) => Object.assign({}, t, { goCat: c });

var OVERVIEW = [G(T('CD Picasso','Margao, Goa','tower'), 0), G(T('Govt. High School','Bethoda, Ponda','school'), 2), G(T('Vasco Fish Market','Vasco, Goa','market'), 4)];


var $ = function (id) { return document.getElementById(id); };
var state = { i: 0, sel: -1, more: false };
var timer = null;

/* ---------- hero ---------- */
var slidesEl = $('hero-slides'), dotsEl = $('hero-dots');
var slideEls = SLIDES.map(function (s) {
  var d = document.createElement('div');
  d.className = 'slide-l';
  d.style.cssText = 'position:absolute;top:56px;left:24px;right:24px;bottom:100px;';
  d.innerHTML = DRAW[s[2]];
  slidesEl.appendChild(d);
  return d;
});
var dotEls = SLIDES.map(function (s, k) {
  var b = document.createElement('button');
  b.setAttribute('aria-label', 'Show featured project ' + (k + 1));
  b.style.cssText = 'width:16px;height:44px;border:0;background:transparent;display:flex;align-items:center;justify-content:center;padding:0';
  b.innerHTML = '<span style="display:block;height:2px;transition:width .3s,background .3s"></span>';
  b.addEventListener('click', function () { go(k); });
  dotsEl.appendChild(b);
  return b.firstChild;
});
function paintHero() {
  var n = SLIDES.length;
  slideEls.forEach(function (el, k) {
    el.style.opacity = k === state.i ? '1' : '0';
    el.style.visibility = k === state.i ? 'visible' : 'hidden';
  });
  dotEls.forEach(function (el, k) {
    el.style.width = k === state.i ? '14px' : '8px';
    el.style.background = k === state.i ? '#FFFFFF' : 'rgba(255,255,255,.35)';
  });
  $('hero-num').textContent = String(state.i + 1).padStart(2, '0');
  $('hero-name').textContent = SLIDES[state.i][0];
  $('hero-place').textContent = SLIDES[state.i][1];
  document.querySelector('.hero-cap .mono').lastChild.textContent = ' / ' + String(n).padStart(2, '0');
}
function go(k) { state.i = (k + SLIDES.length) % SLIDES.length; paintHero(); startTimer(); }
function startTimer() {
  if (timer) clearInterval(timer);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  timer = setInterval(function () { state.i = (state.i + 1) % SLIDES.length; paintHero(); }, AUTOPLAY_SECONDS * 1000);
}
/* swipe the slideshow on touch screens */
(function () {
  var panel = document.querySelector('.hero-p'), x0 = null, y0 = null;
  panel.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  panel.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) go(state.i + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
$('hero-prev').addEventListener('click', function () { go(state.i - 1); });
$('hero-next').addEventListener('click', function () { go(state.i + 1); });

/* ---------- portfolio ---------- */
var BG = function (a, b) { return 'background-image:linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(180deg,' + a + ' 0%,' + b + ' 100%);background-size:28px 28px,28px 28px,100% 100%;cursor:pointer;'; };
var BGS = [BG('#15181E', '#0A0A0B'), BG('#0B5CB5', '#0A0A0B'), BG('#0E1115', '#073F80')];
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

var catList = $('cat-list');
CATEGORIES.forEach(function (c, k) {
  var b = document.createElement('button');
  b.className = 'catb';
  b.setAttribute('data-on', 'false');
  b.innerHTML = '<span class="t">' + esc(c.label) + '</span>';
  b.addEventListener('click', function () { state.sel = k; state.more = false; paintPortfolio(); });
  catList.appendChild(b);
});

function paintPortfolio() {
  var cat = state.sel >= 0 ? CATEGORIES[state.sel] : null;
  Array.prototype.forEach.call(catList.children, function (b, k) {
    b.setAttribute('data-on', k === state.sel ? 'true' : 'false');
  });
  $('cat-head').hidden = !cat;
  if (cat) { $('cat-title').textContent = cat.title; $('cat-text').textContent = cat.text; }
  var tiles = $('tiles'); tiles.innerHTML = '';
  (cat ? cat.tiles : OVERVIEW).forEach(function (t, k) {
    var b = document.createElement('button');
    b.className = 'tile';
    b.setAttribute('style', BGS[k % 3]);
    b.setAttribute('aria-label', t.ph ? 'Empty slot, add a project' : (cat ? 'Open all projects in this category' : 'See ' + t.name + ' and related projects'));
    b.innerHTML = DRAW[t.kind] +
      '<span style="position:relative;display:' + (cat ? 'block' : 'none') + '"><span class="serif" style="display:block;font-size:26px;line-height:1.1">' + esc(t.name) + '</span>' +
      '<span style="display:block;margin-top:6px;font-size:13px;letter-spacing:.02em;color:#BFC4CC">' + esc(t.place) + '</span></span>';
    b.addEventListener('click', function () {
      if (cat) { state.more = true; } else if (t.goCat != null) { state.sel = t.goCat; state.more = false; }
      paintPortfolio();
    });
    tiles.appendChild(b);
  });
  var more = $('more');
  more.hidden = !(cat && state.more);
  if (cat) {
    $('more-title').textContent = cat.title;
    $('more-list').innerHTML = cat.projects.map(function (p) {
      return '<div class="prow rv"><div><h4 class="serif" style="margin:0;font-size:clamp(24px,2.4vw,32px);line-height:1.1;color:#fff;font-weight:400">' + esc(p.name) + '</h4>' +
        '<div style="margin-top:8px;font-size:14px;color:#5BA2FF">' + esc(p.meta) + '</div></div>' +
        '<p style="margin:0;font-size:16px;line-height:1.7;color:#BFC4CC">' + esc(p.brief) + '</p></div>';
    }).join('');
  }
}
$('open-more').addEventListener('click', function () { state.more = true; paintPortfolio(); });
$('close-more').addEventListener('click', function () { state.more = false; paintPortfolio(); });

paintHero(); startTimer(); paintPortfolio();
})();
