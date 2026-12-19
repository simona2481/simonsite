import { i as Mail, n as Phone, r as MapPin } from "../_libs/lucide-react.mjs";
import { y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-6GZmCTGj.js
var import_jsx_runtime = require_jsx_runtime();
var profile = {
	name: "Simon A. Carlyle",
	location: "Santa Ana, CA",
	email: "simona2481@gmail.com",
	cell: "(714) 851-4672",
	home: "(714) 389-4424",
	headline: "Accounting student and bookkeeper, on the path to CPA licensure.",
	summary: "Detail-oriented accounting student pursuing CPA licensure, with hands-on bookkeeping experience and degrees in both accounting (in progress) and computer science. Currently performing full-cycle bookkeeping for a physician-owned practice in QuickBooks Online. Seeking a part-time or internship role in financial accounting, bookkeeping, taxation, or auditing."
};
var education = [{
	school: "Western Governors University",
	credential: "Bachelor of Science, Accounting",
	place: "Remote learning",
	when: "Expected September 2027"
}, {
	school: "Chapman University",
	credential: "Bachelor of Science, Computer Science · minor in Analytics",
	place: "Orange, CA",
	when: "Graduated December 2025"
}];
var experience = [
	{
		org: "Rose Cunningham-Ahumada, D.O. Inc.",
		role: "Bookkeeper",
		place: "Santa Ana, CA",
		when: "October 2026 – Present",
		points: [
			"Perform full-cycle bookkeeping in QuickBooks Online for a newly formed California physician-owned professional corporation.",
			"Established the chart of accounts, covering initial investment, bank accounts, a vehicle, office equipment, and furniture.",
			"Prepare and issue client invoices, process payroll in line with California tax rules, and issue owner reimbursements."
		]
	},
	{
		org: "Jon Schrank CFP, OSAIC",
		role: "Administrative Assistant",
		place: "Orange, CA",
		when: "March 2026 – May 2026",
		points: [
			"Organized and maintained client information and financial documents in a professional CFP office.",
			"Categorized and sorted business expense receipts and bills to support accurate record-keeping.",
			"Handled confidential financial materials and communicated in a professional setting."
		]
	},
	{
		org: "Newport Sea Base, OCBSA",
		role: "STEM Merit Badge Instructor",
		place: "Newport Beach, CA",
		when: "May 2025 – Present",
		points: [
			"Developed and delivered structured lesson plans and documentation for merit badges for scouts ages 11–17.",
			"Trained new staff on curriculum delivery and administrative record-keeping.",
			"Worked with youth and adult staff to resolve operational issues and keep program standards."
		]
	}
];
var coursework = [
	{
		name: "Financial Accounting",
		when: "August 2026"
	},
	{
		name: "Taxation I",
		when: "October 2026"
	},
	{
		name: "Intermediate Accounting I",
		when: "February 2027"
	},
	{
		name: "Accounting Applications, QuickBooks",
		when: "Spring 2026"
	}
];
var skills = [
	"Intuit Bookkeeping Certification",
	"Intuit ProAdvisor QuickBooks Level 1",
	"Excel — formulas, pivot tables, VLOOKUP and XLOOKUP",
	"Tableau and Alteryx",
	"Eagle Scout, 2020"
];
/** Add project entries here when images and write-ups are ready. */
var projects = [];
var nav = [
	{
		href: "#about",
		label: "About"
	},
	{
		href: "#education",
		label: "Education"
	},
	{
		href: "#experience",
		label: "Experience"
	},
	{
		href: "#skills",
		label: "Skills"
	},
	{
		href: "#projects",
		label: "Projects"
	}
];
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#top",
						className: "font-display text-lg tracking-tight text-ink",
						children: "S. Carlyle"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "flex flex-wrap justify-end gap-x-4 gap-y-1 text-sm text-muted",
						children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.href,
							className: "hover:text-accent",
							children: item.label
						}, item.href))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				className: "mx-auto max-w-5xl px-5 pb-24 sm:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "grid gap-10 border-b border-line py-14 sm:py-20 lg:grid-cols-[1.4fr_0.8fr] lg:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm tracking-[0.18em] text-accent uppercase",
								children: "Portfolio"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-3 font-display text-5xl leading-[1.05] font-medium tracking-tight text-ink sm:text-6xl",
								children: profile.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-xl text-lg text-ink",
								children: profile.headline
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
							className: "space-y-3 text-sm text-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
										className: "size-4 text-accent",
										"aria-hidden": true
									}), profile.location]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "flex items-center gap-2 hover:text-accent",
									href: `mailto:${profile.email}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
										className: "size-4 text-accent",
										"aria-hidden": true
									}), profile.email]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "flex items-center gap-2 hover:text-accent",
									href: "tel:+17148514672",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
										className: "size-4 text-accent",
										"aria-hidden": true
									}), profile.cell]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "pl-6",
									children: ["Home ", profile.home]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "about",
						className: "scroll-mt-20 border-b border-line py-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "About" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-3xl font-display text-2xl leading-snug text-ink",
							children: profile.summary
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "education",
						className: "scroll-mt-20 border-b border-line py-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "Education" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 divide-y divide-line",
							children: education.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:gap-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl text-ink",
									children: item.school
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-ink",
									children: item.credential
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted sm:text-right",
									children: [
										item.place,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										item.when
									]
								})]
							}, item.school))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "experience",
						className: "scroll-mt-20 border-b border-line py-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "Experience" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-6 space-y-10",
							children: experience.map((job) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-2xl text-ink",
										children: job.role
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted",
										children: job.when
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm text-accent",
									children: [
										job.org,
										" · ",
										job.place
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 max-w-3xl list-disc space-y-2 pl-5 text-ink marker:text-accent",
									children: job.points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: point }, point))
								})
							] }, job.org))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "skills",
						className: "scroll-mt-20 border-b border-line py-12",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-10 lg:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "Coursework" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-5 divide-y divide-line",
								children: coursework.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-baseline justify-between gap-4 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: course.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "shrink-0 text-sm text-muted",
										children: course.when
									})]
								}, course.name))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "Skills & credentials" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-5 flex flex-wrap gap-2",
								children: skills.map((skill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "rounded-full border border-line bg-accent-soft px-3 py-1.5 text-sm text-ink",
									children: skill
								}, skill))
							})] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "projects",
						className: "scroll-mt-20 py-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, { children: "Projects" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 max-w-2xl text-muted",
								children: "A place for selected work. Cards will appear here as soon as project write-ups and images are added."
							}),
							projects.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 rounded-xl border border-dashed border-line bg-paper-deep/60 px-6 py-10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display text-2xl text-ink",
									children: "Open for the next project"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 max-w-lg text-sm text-muted",
									children: "Share screenshots or a short description and this grid will fill with titled cards, tags, and links."
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-6 grid gap-4 sm:grid-cols-2",
								children: projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "overflow-hidden rounded-xl border border-line bg-paper",
									children: [project.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: project.image,
										alt: "",
										className: "aspect-video w-full object-cover"
									}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-2xl",
												children: project.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-sm text-muted",
												children: project.summary
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-3 text-xs tracking-wide text-accent uppercase",
												children: project.tags.join(" · ")
											})
										]
									})]
								}, project.title))
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: profile.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "hover:text-accent",
						href: `mailto:${profile.email}`,
						children: profile.email
					})]
				})
			})
		]
	});
}
function SectionLabel({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-xs tracking-[0.2em] text-accent uppercase",
		children
	});
}
export { Home as component };
