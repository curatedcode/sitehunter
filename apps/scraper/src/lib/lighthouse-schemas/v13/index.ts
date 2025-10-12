import z from "zod";
import { _AuditDetailsComponents } from "~/lib/lighthouse-schemas/v13/types/audit-details";
import { AuditResult } from "~/lib/lighthouse-schemas/v13/types/audit-result";

const accessibility_manual_customControlsLabels = AuditResult.extend({
	id: z.literal("custom-controls-labels"),
	title: z.literal("Custom controls have associated labels"),
});

const accessibility_manual_customControlsRoles = AuditResult.extend({
	id: z.literal("custom-controls-roles"),
	title: z.literal("Custom controls have ARIA roles"),
});

const accessibility_manual_focusTraps = AuditResult.extend({
	id: z.literal("focus-traps"),
	title: z.literal("User focus is not accidentally trapped in a region"),
});

const accessibility_manual_focusableControls = AuditResult.extend({
	id: z.literal("focusable-controls"),
	title: z.literal("Interactive controls are keyboard focusable"),
});

const accessibility_manual_interactiveElementAffordance = AuditResult.extend({
	id: z.literal("interactive-element-affordance"),
	title: z.literal("Interactive elements indicate their purpose and state"),
});

const accessibility_manual_logicalTabOrder = AuditResult.extend({
	id: z.literal("logical-tab-order"),
	title: z.literal("The page has a logical tab order"),
});

const accessibility_manual_managedFocus = AuditResult.extend({
	id: z.literal("managed-focus"),
	title: z.literal(
		"The user's focus is directed to new content added to the page",
	),
});

const accessibility_manual_offscreenContentHidden = AuditResult.extend({
	id: z.literal("offscreen-content-hidden"),
	title: z.literal("Offscreen content is hidden from assistive technology"),
});

const accessibility_manual_useLandmarks = AuditResult.extend({
	id: z.literal("use-landmarks"),
	title: z.literal("HTML5 landmark elements are used to improve navigation"),
});

const accessibility_manual_visualOrderFollowsDom = AuditResult.extend({
	id: z.literal("visual-order-follows-dom"),
	title: z.literal("Visual order on the page follows DOM order"),
});

const accessibility_accesskeys = AuditResult.extend({
	id: z.literal("accesskeys"),
	title: z
		.literal("`[accesskey]` values are unique")
		.or(z.literal("`[accesskey]` values are not unique")),
});

const accessibility_ariaAllowedAttr = AuditResult.extend({
	id: z.literal("aria-allowed-attr"),
	title: z
		.literal("`[aria-*]` attributes match their roles")
		.or(z.literal("`[aria-*]` attributes do not match their roles")),
});

const accessibility_ariaAllowedRole = AuditResult.extend({
	id: z.literal("aria-allowed-role"),
	title: z
		.literal("Uses ARIA roles only on compatible elements")
		.or(z.literal("Uses ARIA roles on incompatible elements")),
});

const accessibility_ariaCommandName = AuditResult.extend({
	id: z.literal("aria-command-name"),
	title: z
		.literal("`button`, `link`, and `menuitem` elements have accessible names")
		.or(
			z.literal(
				"`button`, `link`, and `menuitem` elements do not have accessible names.",
			),
		),
});

const accessibility_ariaConditionalAttr = AuditResult.extend({
	id: z.literal("aria-conditional-attr"),
	title: z
		.literal("ARIA attributes are used as specified for the element's role")
		.or(
			z.literal(
				"ARIA attributes are not used as specified for the element's role",
			),
		),
});

const accessibility_ariaDeprecatedRole = AuditResult.extend({
	id: z.literal("aria-deprecated-role"),
	title: z
		.literal("Deprecated ARIA roles were not used")
		.or(z.literal("Deprecated ARIA roles were used")),
});

const accessibility_ariaDialogName = AuditResult.extend({
	id: z.literal("aria-dialog-name"),
	title: z
		.literal(
			'Elements with `role="dialog"` or `role="alertdialog"` have accessible names.',
		)
		.or(
			z.literal(
				'Elements with `role="dialog"` or `role="alertdialog"` do not have accessible names.',
			),
		),
});

const accessibility_ariaHiddenBody = AuditResult.extend({
	id: z.literal("aria-hidden-body"),
	title: z
		.literal('`[aria-hidden="true"]` is not present on the document `<body>`')
		.or(
			z.literal('`[aria-hidden="true"]` is present on the document `<body>`'),
		),
});

const accessibility_ariaHiddenFocus = AuditResult.extend({
	id: z.literal("aria-hidden-focus"),
	title: z
		.literal(
			'`[aria-hidden="true"]` elements do not contain focusable descendents',
		)
		.or(
			z.literal(
				'`[aria-hidden="true"]` elements contain focusable descendents',
			),
		),
});

const accessibility_ariaInputFieldName = AuditResult.extend({
	id: z.literal("aria-input-field-name"),
	title: z
		.literal("ARIA input fields have accessible names")
		.or(z.literal("ARIA input fields do not have accessible names")),
});

const accessibility_ariaMeterName = AuditResult.extend({
	id: z.literal("aria-meter-name"),
	title: z
		.literal("ARIA `meter` elements have accessible names")
		.or(z.literal("ARIA `meter` elements do not have accessible names.")),
});

const accessibility_ariaProgressbarName = AuditResult.extend({
	id: z.literal("aria-progressbar-name"),
	title: z
		.literal("ARIA `progressbar` elements have accessible names")
		.or(z.literal("ARIA `progressbar` elements do not have accessible names.")),
});

const accessibility_ariaProhibitedAttr = AuditResult.extend({
	id: z.literal("aria-prohibited-attr"),
	title: z
		.literal("Elements use only permitted ARIA attributes")
		.or(z.literal("Elements use prohibited ARIA attributes")),
});

const accessibility_ariaRequiredAttr = AuditResult.extend({
	id: z.literal("aria-required-attr"),
	title: z
		.literal("`[role]`s have all required `[aria-*]` attributes")
		.or(z.literal("`[role]`s do not have all required `[aria-*]` attributes")),
});

const accessibility_ariaRequiredChildren = AuditResult.extend({
	id: z.literal("aria-required-children"),
	title: z
		.literal(
			"Elements with an ARIA `[role]` that require children to contain a specific `[role]` have all required children.",
		)
		.or(
			z.literal(
				"Elements with an ARIA `[role]` that require children to contain a specific `[role]` are missing some or all of those required children.",
			),
		),
});

const accessibility_ariaRequiredParent = AuditResult.extend({
	id: z.literal("aria-required-parent"),
	title: z
		.literal("`[role]`s are contained by their required parent element")
		.or(
			z.literal("`[role]`s are not contained by their required parent element"),
		),
});

const accessibility_ariaRoles = AuditResult.extend({
	id: z.literal("aria-roles"),
	title: z
		.literal("`[role]` values are valid")
		.or(z.literal("`[role]` values are not valid")),
});

const accessibility_ariaText = AuditResult.extend({
	id: z.literal("aria-text"),
	title: z
		.literal(
			"Elements with the `role=text` attribute do not have focusable descendents.",
		)
		.or(
			z.literal(
				"Elements with the `role=text` attribute do have focusable descendents.",
			),
		),
});

const accessibility_ariaToggleFieldName = AuditResult.extend({
	id: z.literal("aria-toggle-field-name"),
	title: z
		.literal("ARIA toggle fields have accessible names")
		.or(z.literal("ARIA toggle fields do not have accessible names")),
});

const accessibility_ariaTooltipName = AuditResult.extend({
	id: z.literal("aria-tooltip-name"),
	title: z
		.literal("ARIA `tooltip` elements have accessible names")
		.or(z.literal("ARIA `tooltip` elements do not have accessible names.")),
});

const accessibility_ariaTreeitemName = AuditResult.extend({
	id: z.literal("aria-treeitem-name"),
	title: z
		.literal("ARIA `treeitem` elements have accessible names")
		.or(z.literal("ARIA `treeitem` elements do not have accessible names.")),
});

const accessibility_ariaValidAttrValue = AuditResult.extend({
	id: z.literal("aria-valid-attr-value"),
	title: z
		.literal("`[aria-*]` attributes have valid values")
		.or(z.literal("`[aria-*]` attributes do not have valid values")),
});

const accessibility_ariaValidAttr = AuditResult.extend({
	id: z.literal("aria-valid-attr"),
	title: z
		.literal("`[aria-*]` attributes are valid and not misspelled")
		.or(z.literal("`[aria-*]` attributes are not valid or misspelled")),
});

const accessibility_buttonName = AuditResult.extend({
	id: z.literal("button-name"),
	title: z
		.literal("Buttons have an accessible name")
		.or(z.literal("Buttons do not have an accessible name")),
});

const accessibility_bypass = AuditResult.extend({
	id: z.literal("bypass"),
	title: z
		.literal("The page contains a heading, skip link, or landmark region")
		.or(
			z.literal(
				"The page does not contain a heading, skip link, or landmark region",
			),
		),
});

const accessibility_colorContrast = AuditResult.extend({
	id: z.literal("color-contrast"),
	title: z
		.literal(
			"Background and foreground colors have a sufficient contrast ratio",
		)
		.or(
			z.literal(
				"Background and foreground colors do not have a sufficient contrast ratio.",
			),
		),
});

const accessibility_definitionList = AuditResult.extend({
	id: z.literal("definition-list"),
	title: z
		.literal(
			"`<dl>`'s contain only properly-ordered `<dt>` and `<dd>` groups, `<script>`, `<template>` or `<div>` elements.",
		)
		.or(
			z.literal(
				"`<dl>`'s do not contain only properly-ordered `<dt>` and `<dd>` groups, `<script>`, `<template>` or `<div>` elements.",
			),
		),
});

const accessibility_dlitem = AuditResult.extend({
	id: z.literal("dlitem"),
	title: z
		.literal("Definition list items are wrapped in `<dl>` elements")
		.or(z.literal("Definition list items are not wrapped in `<dl>` elements")),
});

const accessibility_documentTitle = AuditResult.extend({
	id: z.literal("document-title"),
	title: z
		.literal("Document has a `<title>` element")
		.or(z.literal("Document doesn't have a `<title>` element")),
});

const accessibility_duplicateIdAria = AuditResult.extend({
	id: z.literal("duplicate-id-aria"),
	title: z
		.literal("ARIA IDs are unique")
		.or(z.literal("ARIA IDs are not unique")),
});

const accessibility_emptyHeading = AuditResult.extend({
	id: z.literal("empty-heading"),
	title: z
		.literal("All heading elements contain content.")
		.or(z.literal("Heading elements do not contain content.")),
});

const accessibility_formFieldMultipleLabels = AuditResult.extend({
	id: z.literal("form-field-multiple-labels"),
	title: z
		.literal("No form fields have multiple labels")
		.or(z.literal("Form fields have multiple labels")),
});

const accessibility_frameTitle = AuditResult.extend({
	id: z.literal("frame-title"),
	title: z
		.literal("`<frame>` or `<iframe>` elements have a title")
		.or(z.literal("`<frame>` or `<iframe>` elements do not have a title")),
});

const accessibility_headingOrder = AuditResult.extend({
	id: z.literal("heading-order"),
	title: z
		.literal("Heading elements appear in a sequentially-descending order")
		.or(
			z.literal("Heading elements are not in a sequentially-descending order"),
		),
});

const accessibility_htmlHasLang = AuditResult.extend({
	id: z.literal("html-has-lang"),
	title: z
		.literal("`<html>` element has a `[lang]` attribute")
		.or(z.literal("`<html>` element does not have a `[lang]` attribute")),
});

const accessibility_htmlLangValid = AuditResult.extend({
	id: z.literal("html-lang-valid"),
	title: z
		.literal("`<html>` element has a valid value for its `[lang]` attribute")
		.or(
			z.literal(
				"`<html>` element does not have a valid value for its `[lang]` attribute.",
			),
		),
});

const accessibility_htmlXmlLangMismatch = AuditResult.extend({
	id: z.literal("html-xml-lang-mismatch"),
	title: z
		.literal(
			"`<html>` element has an `[xml:lang]` attribute with the same base language as the `[lang]` attribute.",
		)
		.or(
			z.literal(
				"`<html>` element does not have an `[xml:lang]` attribute with the same base language as the `[lang]` attribute.",
			),
		),
});

const accessibility_identicalLinksSamePurpose = AuditResult.extend({
	id: z.literal("identical-links-same-purpose"),
	title: z
		.literal("Identical links have the same purpose.")
		.or(z.literal("Identical links do not have the same purpose.")),
});

const accessibility_imageAlt = AuditResult.extend({
	id: z.literal("image-alt"),
	title: z
		.literal("Image elements have `[alt]` attributes")
		.or(z.literal("Image elements do not have `[alt]` attributes")),
});

const accessibility_imageRedundantAlt = AuditResult.extend({
	id: z.literal("image-redundant-alt"),
	title: z
		.literal(
			"Image elements do not have `[alt]` attributes that are redundant text.",
		)
		.or(
			z.literal(
				"Image elements have `[alt]` attributes that are redundant text.",
			),
		),
});

const accessibility_inputButtonName = AuditResult.extend({
	id: z.literal("input-button-name"),
	title: z
		.literal("Input buttons have discernible text.")
		.or(z.literal("Input buttons do not have discernible text.")),
});

const accessibility_inputImageAlt = AuditResult.extend({
	id: z.literal("input-image-alt"),
	title: z
		.literal('`<input type="image">` elements have `[alt]` text')
		.or(z.literal('`<input type="image">` elements do not have `[alt]` text')),
});

const accessibility_labelContentNameMismatch = AuditResult.extend({
	id: z.literal("label-content-name-mismatch"),
	title: z
		.literal(
			"Elements with visible text labels have matching accessible names.",
		)
		.or(
			z.literal(
				"Elements with visible text labels do not have matching accessible names.",
			),
		),
});

const accessibility_label = AuditResult.extend({
	id: z.literal("label"),
	title: z
		.literal("Form elements have associated labels")
		.or(z.literal("Form elements do not have associated labels")),
});

const accessibility_landmarkOneMain = AuditResult.extend({
	id: z.literal("landmark-one-main"),
	title: z
		.literal("Document has a main landmark.")
		.or(z.literal("Document does not have a main landmark.")),
});

const accessibility_linkInTextBlock = AuditResult.extend({
	id: z.literal("link-in-text-block"),
	title: z
		.literal("Links are distinguishable without relying on color.")
		.or(z.literal("Links rely on color to be distinguishable.")),
});

const accessibility_linkName = AuditResult.extend({
	id: z.literal("link-name"),
	title: z
		.literal("Links have a discernible name")
		.or(z.literal("Links do not have a discernible name")),
});

const accessibility_list = AuditResult.extend({
	id: z.literal("list"),
	title: z
		.literal(
			"Lists contain only `<li>` elements and script supporting elements (`<script>` and `<template>`).",
		)
		.or(
			z.literal(
				"Lists do not contain only `<li>` elements and script supporting elements (`<script>` and `<template>`).",
			),
		),
});

const accessibility_listitem = AuditResult.extend({
	id: z.literal("listitem"),
	title: z
		.literal(
			"List items (`<li>`) are contained within `<ul>`, `<ol>` or `<menu>` parent elements",
		)
		.or(
			z.literal(
				"List items (`<li>`) are not contained within `<ul>`, `<ol>` or `<menu>` parent elements.",
			),
		),
});

const accessibility_metaRefresh = AuditResult.extend({
	id: z.literal("meta-refresh"),
	title: z
		.literal('The document does not use `<meta http-equiv="refresh">`')
		.or(z.literal('The document uses `<meta http-equiv="refresh">`')),
});

const accessibility_metaViewport = AuditResult.extend({
	id: z.literal("meta-viewport"),
	title: z
		.literal(
			'`[user-scalable="no"]` is not used in the `<meta name="viewport">` element and the `[maximum-scale]` attribute is not less than 5.',
		)
		.or(
			z.literal(
				'`[user-scalable="no"]` is used in the `<meta name="viewport">` element or the `[maximum-scale]` attribute is less than 5.',
			),
		),
});

const accessibility_objectAlt = AuditResult.extend({
	id: z.literal("object-alt"),
	title: z
		.literal("`<object>` elements have alternate text")
		.or(z.literal("`<object>` elements do not have alternate text")),
});

const accessibility_selectName = AuditResult.extend({
	id: z.literal("select-name"),
	title: z
		.literal("Select elements have associated label elements.")
		.or(z.literal("Select elements do not have associated label elements.")),
});

const accessibility_skipLink = AuditResult.extend({
	id: z.literal("skip-link"),
	title: z
		.literal("Skip links are focusable.")
		.or(z.literal("Skip links are not focusable.")),
});

const accessibility_tabindex = AuditResult.extend({
	id: z.literal("tabindex"),
	title: z
		.literal("No element has a `[tabindex]` value greater than 0")
		.or(z.literal("Some elements have a `[tabindex]` value greater than 0")),
});

const accessibility_tableDuplicateName = AuditResult.extend({
	id: z.literal("table-duplicate-name"),
	title: z
		.literal(
			"Tables have different content in the summary attribute and `<caption>`.",
		)
		.or(
			z.literal(
				"Tables have the same content in the summary attribute and `<caption>.`",
			),
		),
});

const accessibility_tableFakeCaption = AuditResult.extend({
	id: z.literal("table-fake-caption"),
	title: z
		.literal(
			"Tables use `<caption>` instead of cells with the `[colspan]` attribute to indicate a caption.",
		)
		.or(
			z.literal(
				"Tables do not use `<caption>` instead of cells with the `[colspan]` attribute to indicate a caption.",
			),
		),
});

const accessibility_targetSize = AuditResult.extend({
	id: z.literal("target-size"),
	title: z
		.literal("Touch targets have sufficient size and spacing.")
		.or(z.literal("Touch targets do not have sufficient size or spacing.")),
});

const accessibility_thHasDataCells = AuditResult.extend({
	id: z.literal("th-has-data-cells"),
	title: z
		.literal(
			'`<th>` elements and elements with `[role="columnheader"/"rowheader"]` have data cells they describe.',
		)
		.or(
			z.literal(
				'`<th>` elements and elements with `[role="columnheader"/"rowheader"]` do not have data cells they describe.\'',
			),
		),
});

const accessibility_tdHasHeader = AuditResult.extend({
	id: z.literal("td-has-header"),
	title: z
		.literal(
			"`<td>` elements in a large `<table>` have one or more table headers.",
		)
		.or(
			z.literal(
				"`<td>` elements in a large `<table>` do not have table headers.",
			),
		),
});

const accessibility_tdHeadersAttr = AuditResult.extend({
	id: z.literal("td-headers-attr"),
	title: z
		.literal(
			"Cells in a `<table>` element that use the `[headers]` attribute refer to table cells within the same table.",
		)
		.or(
			z.literal(
				"Cells in a `<table>` element that use the `[headers]` attribute refer to an element `id` not found within the same table.",
			),
		),
});

const accessibility_validLang = AuditResult.extend({
	id: z.literal("valid-lang"),
	title: z
		.literal("`[lang]` attributes have a valid value")
		.or(z.literal("`[lang]` attributes do not have a valid value")),
});

const accessibility_videoCaption = AuditResult.extend({
	id: z.literal("video-caption"),
	title: z
		.literal(
			'`<video>` elements contain a `<track>` element with `[kind="captions"]`',
		)
		.or(
			z.literal(
				'`<video>` elements do not contain a `<track>` element with `[kind="captions"]`.',
			),
		),
});

const byteEfficiency_totalByteWeight = AuditResult.extend({
	id: z.literal("total-byte-weight"),
	title: z
		.literal("Avoids enormous network payloads")
		.or(z.literal("Avoid enormous network payloads")),
});

const byteEfficiency_unminifiedCss = AuditResult.extend({
	id: z.literal("unminified-css"),
	title: z.literal("Minify CSS"),
});

const byteEfficiency_unminifiedJavascript = AuditResult.extend({
	id: z.literal("unminified-javascript"),
	title: z.literal("Minify JavaScript"),
});

const byteEfficiency_unusedCssRules = AuditResult.extend({
	id: z.literal("unused-css-rules"),
	title: z.literal("Reduce unused CSS"),
});

const byteEfficiency_unusedJavascript = AuditResult.extend({
	id: z.literal("unused-javascript"),
	title: z.literal("Reduce unused JavaScript"),
});

const dobetterweb_charset = AuditResult.extend({
	id: z.literal("charset"),
	title: z
		.literal("Properly defines charset")
		.or(
			z.literal(
				"Charset declaration is missing or occurs too late in the HTML",
			),
		),
});

const dobetterweb_doctype = AuditResult.extend({
	id: z.literal("doctype"),
	title: z
		.literal("Page has the HTML doctype")
		.or(z.literal("Page lacks the HTML doctype, thus triggering quirks-mode")),
});

const dobetterweb_geolocationOnStart = AuditResult.extend({
	id: z.literal("geolocation-on-start"),
	title: z
		.literal("Avoids requesting the geolocation permission on page load")
		.or(z.literal("Requests the geolocation permission on page load")),
});

const dobetterweb_inspectorIssues = AuditResult.extend({
	id: z.literal("inspector-issues"),
	title: z
		.literal("No issues in the `Issues` panel in Chrome Devtools")
		.or(
			z.literal("Issues were logged in the `Issues` panel in Chrome Devtools"),
		),
});

const dobetterweb_jsLibraries = AuditResult.extend({
	id: z.literal("js-libraries"),
	title: z.literal("Detected JavaScript libraries"),
});

const dobetterweb_notificationOnStart = AuditResult.extend({
	id: z.literal("notification-on-start"),
	title: z
		.literal("Avoids requesting the notification permission on page load")
		.or(z.literal("Requests the notification permission on page load")),
});

const dobetterweb_pastePreventingInputs = AuditResult.extend({
	id: z.literal("paste-preventing-inputs"),
	title: z
		.literal("Allows users to paste into input fields")
		.or(z.literal("Prevents users from pasting into input fields")),
});

const insights_cacheInsight = AuditResult.extend({
	id: z.literal("cache-insight"),
	title: z.literal("Use efficient cache lifetimes"),
});

const insights_clsCulpritsInsight = AuditResult.extend({
	id: z.literal("cls-culprits-insight"),
	title: z.literal("Layout shift culprits"),
});

const insights_documentLatencyInsight = AuditResult.extend({
	id: z.literal("document-latency-insight"),
	title: z.literal("Document request latency"),
});

const insights_domSizeInsight = AuditResult.extend({
	id: z.literal("dom-size-insight"),
	title: z.literal("Optimize DOM size"),
});

const insights_duplicatedJavascriptInsight = AuditResult.extend({
	id: z.literal("duplicated-javascript-insight"),
	title: z.literal("Duplicated JavaScript"),
});

const insights_fontDisplayInsight = AuditResult.extend({
	id: z.literal("font-display-insight"),
	title: z.literal("Font display"),
});

const insights_forcedReflowInsight = AuditResult.extend({
	id: z.literal("forced-reflow-insight"),
	title: z.literal("Forced reflow"),
});

const insights_imageDeliveryInsight = AuditResult.extend({
	id: z.literal("image-delivery-insight"),
	title: z.literal("Improve image delivery"),
});

const insights_inpBreakdownInsight = AuditResult.extend({
	id: z.literal("inp-breakdown-insight"),
	title: z.literal("INP breakdown"),
});

const insights_lcpBreakdownInsight = AuditResult.extend({
	id: z.literal("lcp-breakdown-insight"),
	title: z.literal("LCP breakdown"),
});

const insights_lcpDiscoveryInsight = AuditResult.extend({
	id: z.literal("lcp-discovery-insight"),
	title: z.literal("LCP request discovery"),
});

const insights_legacyJavascriptInsight = AuditResult.extend({
	id: z.literal("legacy-javascript-insight"),
	title: z.literal("Legacy JavaScript"),
});

const insights_modernHttpInsight = AuditResult.extend({
	id: z.literal("modern-http-insight"),
	title: z.literal("Modern HTTP"),
});

const insights_networkDependencyTreeInsight = AuditResult.extend({
	id: z.literal("network-dependency-tree-insight"),
	title: z.literal("Network dependency tree"),
});

const insights_renderBlockingInsight = AuditResult.extend({
	id: z.literal("render-blocking-insight"),
	title: z.literal("Render blocking requests"),
});

const _insights_slowCssSelectorInsight = AuditResult.extend({
	id: z.literal("slow-css-selector-insight"),
	title: z.literal("CSS Selector costs"),
});

const insights_thirdPartiesInsight = AuditResult.extend({
	id: z.literal("third-parties-insight"),
	title: z.literal("3rd parties"),
});

const insights_viewportInsight = AuditResult.extend({
	id: z.literal("viewport-insight"),
	title: z.literal("Optimize viewport for mobile"),
});

const metrics_cumulativeLayoutShift = AuditResult.extend({
	id: z.literal("cumulative-layout-shift"),
	title: z.literal("Cumulative Layout Shift"),
});

const metrics_firstContentfulPaint = AuditResult.extend({
	id: z.literal("first-contentful-paint"),
	title: z.literal("First Contentful Paint"),
});

const metrics_interactive = AuditResult.extend({
	id: z.literal("interactive"),
	title: z.literal("Time to Interactive"),
});

const metrics_largestContentfulPaint = AuditResult.extend({
	id: z.literal("largest-contentful-paint"),
	title: z.literal("Largest Contentful Paint"),
});

const metrics_maxPotentialFid = AuditResult.extend({
	id: z.literal("max-potential-fid"),
	title: z.literal("Max Potential First Input Delay"),
});

const metrics_speedIndex = AuditResult.extend({
	id: z.literal("speed-index"),
	title: z.literal("Speed Index"),
});

const metrics_totalBlockingTime = AuditResult.extend({
	id: z.literal("total-blocking-time"),
	title: z.literal("Total Blocking Time"),
});

const seo_manual_structuredData = AuditResult.extend({
	id: z.literal("structured-data"),
	title: z.literal("Structured data is valid"),
});

const seo_canonical = AuditResult.extend({
	id: z.literal("canonical"),
	title: z
		.literal("Document has a valid `rel=canonical`")
		.or(z.literal("Document does not have a valid `rel=canonical`")),
});

const seo_crawlableAnchors = AuditResult.extend({
	id: z.literal("crawlable-anchors"),
	title: z
		.literal("Links are crawlable")
		.or(z.literal("Links are not crawlable")),
});

const seo_hreflang = AuditResult.extend({
	id: z.literal("hreflang"),
	title: z
		.literal("Document has a valid `hreflang`")
		.or(z.literal("Document doesn't have a valid `hreflang`")),
});

const seo_httpStatusCode = AuditResult.extend({
	id: z.literal("http-status-code"),
	title: z
		.literal("Page has successful HTTP status code")
		.or(z.literal("Page has unsuccessful HTTP status code")),
});

const seo_isCrawlable = AuditResult.extend({
	id: z.literal("is-crawlable"),
	title: z
		.literal("Page isn’t blocked from indexing")
		.or(z.literal("Page is blocked from indexing")),
});

const seo_linkText = AuditResult.extend({
	id: z.literal("link-text"),
	title: z
		.literal("Links have descriptive text")
		.or(z.literal("Links do not have descriptive text")),
});

const seo_metaDescription = AuditResult.extend({
	id: z.literal("meta-description"),
	title: z
		.literal("Document has a meta description")
		.or(z.literal("Document does not have a meta description")),
});

const seo_robotsTxt = AuditResult.extend({
	id: z.literal("robots-txt"),
	title: z
		.literal("robots.txt is valid")
		.or(z.literal("robots.txt is not valid")),
});

const _autocomplete = AuditResult.extend({
	id: z.literal("autocomplete"),
	title: z
		.literal("`<input>` elements correctly use `autocomplete`")
		.or(
			z.literal(
				"`<input>` elements do not have correct `autocomplete` attributes",
			),
		),
});

const bfCache = AuditResult.extend({
	id: z.literal("bf-cache"),
	title: z
		.literal("Page didn't prevent back/forward cache restoration")
		.or(z.literal("Page prevented back/forward cache restoration")),
});

const bootupTime = AuditResult.extend({
	id: z.literal("bootup-time"),
	title: z
		.literal("JavaScript execution time")
		.or(z.literal("Reduce JavaScript execution time")),
});

const clickjackingMitigation = AuditResult.extend({
	id: z.literal("clickjacking-mitigation"),
	title: z.literal("Mitigate clickjacking with XFO or CSP"),
});

const cspXss = AuditResult.extend({
	id: z.literal("csp-xss"),
	title: z.literal("Ensure CSP is effective against XSS attacks"),
});

const deprecations = AuditResult.extend({
	id: z.literal("deprecations"),
	title: z
		.literal("Avoids deprecated APIs")
		.or(z.literal("Uses deprecated APIs")),
});

const diagnostics = AuditResult.extend({
	id: z.literal("diagnostics"),
	title: z.literal("Diagnostics"),
});

const errorsInConsole = AuditResult.extend({
	id: z.literal("errors-in-console"),
	title: z
		.literal("No browser errors logged to the console")
		.or(z.literal("Browser errors were logged to the console")),
});

const finalScreenshot = AuditResult.extend({
	id: z.literal("final-screenshot"),
	title: z.literal("Final Screenshot"),
});

const hasHsts = AuditResult.extend({
	id: z.literal("has-hsts"),
	title: z.literal("Use a strong HSTS policy"),
});

const imageAspectRatio = AuditResult.extend({
	id: z.literal("image-aspect-ratio"),
	title: z
		.literal("Displays images with correct aspect ratio")
		.or(z.literal("Displays images with incorrect aspect ratio")),
});

const imageSizeResponsive = AuditResult.extend({
	id: z.literal("image-size-responsive"),
	title: z
		.literal("Serves images with appropriate resolution")
		.or(z.literal("Serves images with low resolution")),
});

const isOnHttps = AuditResult.extend({
	id: z.literal("is-on-https"),
	title: z.literal("Uses HTTPS").or(z.literal("Does not use HTTPS")),
});

/**
 * @replaced
 * with `cls-culprits-insight`
 */
const layoutShifts = z.unknown();

const longTasks = AuditResult.extend({
	id: z.literal("long-tasks"),
	title: z.literal("Avoid long main-thread tasks"),
});

const mainThreadTasks = AuditResult.extend({
	id: z.literal("main-thread-tasks"),
	title: z.literal("Tasks"),
});

const mainthreadWorkBreakdown = AuditResult.extend({
	id: z.literal("mainthread-work-breakdown"),
	title: z
		.literal("Minimizes main-thread work")
		.or(z.literal("Minimize main-thread work")),
});

const metrics = AuditResult.extend({
	id: z.literal("metrics"),
	title: z.literal("Metrics"),
});

const networkRequests = AuditResult.extend({
	id: z.literal("network-requests"),
	title: z.literal("Network Requests"),
});

const networkRtt = AuditResult.extend({
	id: z.literal("network-rtt"),
	title: z.literal("Network Round Trip Times"),
});

const networkServerLatency = AuditResult.extend({
	id: z.literal("network-server-latency"),
	title: z.literal("Server Backend Latencies"),
});

const nonCompositedAnimations = AuditResult.extend({
	id: z.literal("non-composited-animations"),
	title: z.literal("Avoid non-composited animations"),
});

const _oopifIframeTestAudit = AuditResult.extend({
	id: z.literal("oopif-iframe-test-audit"),
	title: z.literal("IFrame Elements"),
});

const originIsolation = AuditResult.extend({
	id: z.literal("origin-isolation"),
	title: z.literal("Ensure proper origin isolation with COOP"),
});

const _predictivePerf = AuditResult.extend({
	id: z.literal("predictive-perf"),
	title: z.literal("Predicted Performance (beta)"),
});

const redirectsHttp = AuditResult.extend({
	id: z.literal("redirects-http"),
	title: z
		.literal("Redirects HTTP traffic to HTTPS")
		.or(z.literal("Does not redirect HTTP traffic to HTTPS")),
});

const redirects = AuditResult.extend({
	id: z.literal("redirects"),
	title: z.literal("Avoid multiple page redirects"),
});

const resourceSummary = AuditResult.extend({
	id: z.literal("resource-summary"),
	title: z.literal("Resources Summary"),
});

const screenshotThumbnails = AuditResult.extend({
	id: z.literal("screenshot-thumbnails"),
	title: z.literal("Screenshot Thumbnails"),
});

const scriptTreemapData = AuditResult.extend({
	id: z.literal("script-treemap-data"),
	title: z.literal("Script Treemap Data"),
});

const serverResponseTime = AuditResult.extend({
	id: z.literal("server-response-time"),
	title: z
		.literal("Initial server response time was short")
		.or(z.literal("Reduce initial server response time")),
});

const thirdPartyCookies = AuditResult.extend({
	id: z.literal("third-party-cookies"),
	title: z
		.literal("Avoids third-party cookies")
		.or(z.literal("Uses third-party cookies")),
});

const trustedTypesXss = AuditResult.extend({
	id: z.literal("trusted-types-xss"),
	title: z.literal("Mitigate DOM-based XSS with Trusted Types"),
});

const unsizedImages = AuditResult.extend({
	id: z.literal("unsized-images"),
	title: z
		.literal("Image elements have explicit `width` and `height`")
		.or(z.literal("Image elements do not have explicit `width` and `height`")),
});

const userTimings = AuditResult.extend({
	id: z.literal("user-timings"),
	title: z.literal("User Timing marks and measures"),
});

const validSourceMaps = AuditResult.extend({
	id: z.literal("valid-source-maps"),
	title: z
		.literal("Page has valid source maps")
		.or(z.literal("Missing source maps for large first-party JavaScript")),
});

export const lh13Schema = z.object({
	lighthouseVersion: z.string(),
	requestedUrl: z.string(),
	mainDocumentUrl: z.string(),
	finalDisplayedUrl: z.string(),
	finalUrl: z.string(),
	fetchTime: z.string(),
	gatherMode: z.string(),
	runWarnings: z.array(z.any()),
	userAgent: z.string(),
	environment: z.object({
		networkUserAgent: z.string(),
		hostUserAgent: z.string(),
		benchmarkIndex: z.number(),
		credits: z.object({
			"axe-core": z.string(),
		}),
	}),
	audits: z.object({
		"is-on-https": isOnHttps,
		"redirects-http": redirectsHttp,
		"first-contentful-paint": metrics_firstContentfulPaint,
		"largest-contentful-paint": metrics_largestContentfulPaint,
		"speed-index": metrics_speedIndex,
		"screenshot-thumbnails": screenshotThumbnails,
		"final-screenshot": finalScreenshot,
		"total-blocking-time": metrics_totalBlockingTime,
		"max-potential-fid": metrics_maxPotentialFid,
		"cumulative-layout-shift": metrics_cumulativeLayoutShift,
		"errors-in-console": errorsInConsole,
		"server-response-time": serverResponseTime,
		interactive: metrics_interactive,
		"user-timings": userTimings,
		redirects: redirects,
		"image-aspect-ratio": imageAspectRatio,
		"image-size-responsive": imageSizeResponsive,
		deprecations: deprecations,
		"third-party-cookies": thirdPartyCookies,
		"mainthread-work-breakdown": mainthreadWorkBreakdown,
		"bootup-time": bootupTime,
		diagnostics: diagnostics,
		"network-requests": networkRequests,
		"network-rtt": networkRtt,
		"network-server-latency": networkServerLatency,
		"main-thread-tasks": mainThreadTasks,
		metrics: metrics,
		"resource-summary": resourceSummary,
		"layout-shifts": layoutShifts,
		"long-tasks": longTasks,
		"non-composited-animations": nonCompositedAnimations,
		"unsized-images": unsizedImages,
		"valid-source-maps": validSourceMaps,
		"csp-xss": cspXss,
		"has-hsts": hasHsts,
		"origin-isolation": originIsolation,
		"clickjacking-mitigation": clickjackingMitigation,
		"trusted-types-xss": trustedTypesXss,
		"script-treemap-data": scriptTreemapData,
		accesskeys: accessibility_accesskeys,
		"aria-allowed-attr": accessibility_ariaAllowedAttr,
		"aria-allowed-role": accessibility_ariaAllowedRole,
		"aria-command-name": accessibility_ariaCommandName,
		"aria-conditional-attr": accessibility_ariaConditionalAttr,
		"aria-deprecated-role": accessibility_ariaDeprecatedRole,
		"aria-dialog-name": accessibility_ariaDialogName,
		"aria-hidden-body": accessibility_ariaHiddenBody,
		"aria-hidden-focus": accessibility_ariaHiddenFocus,
		"aria-input-field-name": accessibility_ariaInputFieldName,
		"aria-meter-name": accessibility_ariaMeterName,
		"aria-progressbar-name": accessibility_ariaProgressbarName,
		"aria-prohibited-attr": accessibility_ariaProhibitedAttr,
		"aria-required-attr": accessibility_ariaRequiredAttr,
		"aria-required-children": accessibility_ariaRequiredChildren,
		"aria-required-parent": accessibility_ariaRequiredParent,
		"aria-roles": accessibility_ariaRoles,
		"aria-text": accessibility_ariaText,
		"aria-toggle-field-name": accessibility_ariaToggleFieldName,
		"aria-tooltip-name": accessibility_ariaTooltipName,
		"aria-treeitem-name": accessibility_ariaTreeitemName,
		"aria-valid-attr-value": accessibility_ariaValidAttrValue,
		"aria-valid-attr": accessibility_ariaValidAttr,
		"button-name": accessibility_buttonName,
		bypass: accessibility_bypass,
		"color-contrast": accessibility_colorContrast,
		"definition-list": accessibility_definitionList,
		dlitem: accessibility_dlitem,
		"document-title": accessibility_documentTitle,
		"duplicate-id-aria": accessibility_duplicateIdAria,
		"empty-heading": accessibility_emptyHeading,
		"form-field-multiple-labels": accessibility_formFieldMultipleLabels,
		"frame-title": accessibility_frameTitle,
		"heading-order": accessibility_headingOrder,
		"html-has-lang": accessibility_htmlHasLang,
		"html-lang-valid": accessibility_htmlLangValid,
		"html-xml-lang-mismatch": accessibility_htmlXmlLangMismatch,
		"identical-links-same-purpose": accessibility_identicalLinksSamePurpose,
		"image-alt": accessibility_imageAlt,
		"image-redundant-alt": accessibility_imageRedundantAlt,
		"input-button-name": accessibility_inputButtonName,
		"input-image-alt": accessibility_inputImageAlt,
		"label-content-name-mismatch": accessibility_labelContentNameMismatch,
		label: accessibility_label,
		"landmark-one-main": accessibility_landmarkOneMain,
		"link-name": accessibility_linkName,
		"link-in-text-block": accessibility_linkInTextBlock,
		list: accessibility_list,
		listitem: accessibility_listitem,
		"meta-refresh": accessibility_metaRefresh,
		"meta-viewport": accessibility_metaViewport,
		"object-alt": accessibility_objectAlt,
		"select-name": accessibility_selectName,
		"skip-link": accessibility_skipLink,
		tabindex: accessibility_tabindex,
		"table-duplicate-name": accessibility_tableDuplicateName,
		"table-fake-caption": accessibility_tableFakeCaption,
		"target-size": accessibility_targetSize,
		"td-has-header": accessibility_tdHasHeader,
		"td-headers-attr": accessibility_tdHeadersAttr,
		"th-has-data-cells": accessibility_thHasDataCells,
		"valid-lang": accessibility_validLang,
		"video-caption": accessibility_videoCaption,
		"custom-controls-labels": accessibility_manual_customControlsLabels,
		"custom-controls-roles": accessibility_manual_customControlsRoles,
		"focus-traps": accessibility_manual_focusTraps,
		"focusable-controls": accessibility_manual_focusableControls,
		"interactive-element-affordance":
			accessibility_manual_interactiveElementAffordance,
		"logical-tab-order": accessibility_manual_logicalTabOrder,
		"managed-focus": accessibility_manual_managedFocus,
		"offscreen-content-hidden": accessibility_manual_offscreenContentHidden,
		"use-landmarks": accessibility_manual_useLandmarks,
		"visual-order-follows-dom": accessibility_manual_visualOrderFollowsDom,
		"total-byte-weight": byteEfficiency_totalByteWeight,
		"unminified-css": byteEfficiency_unminifiedCss,
		"unminified-javascript": byteEfficiency_unminifiedJavascript,
		"unused-css-rules": byteEfficiency_unusedCssRules,
		"unused-javascript": byteEfficiency_unusedJavascript,
		doctype: dobetterweb_doctype,
		charset: dobetterweb_charset,
		"geolocation-on-start": dobetterweb_geolocationOnStart,
		"inspector-issues": dobetterweb_inspectorIssues,
		"js-libraries": dobetterweb_jsLibraries,
		"notification-on-start": dobetterweb_notificationOnStart,
		"paste-preventing-inputs": dobetterweb_pastePreventingInputs,
		"meta-description": seo_metaDescription,
		"http-status-code": seo_httpStatusCode,
		"link-text": seo_linkText,
		"crawlable-anchors": seo_crawlableAnchors,
		"is-crawlable": seo_isCrawlable,
		"robots-txt": seo_robotsTxt,
		hreflang: seo_hreflang,
		canonical: seo_canonical,
		"structured-data": seo_manual_structuredData,
		"bf-cache": bfCache,
		"cache-insight": insights_cacheInsight,
		"cls-culprits-insight": insights_clsCulpritsInsight,
		"document-latency-insight": insights_documentLatencyInsight,
		"dom-size-insight": insights_domSizeInsight,
		"duplicated-javascript-insight": insights_duplicatedJavascriptInsight,
		"font-display-insight": insights_fontDisplayInsight,
		"forced-reflow-insight": insights_forcedReflowInsight,
		"image-delivery-insight": insights_imageDeliveryInsight,
		"inp-breakdown-insight": insights_inpBreakdownInsight,
		"lcp-breakdown-insight": insights_lcpBreakdownInsight,
		"lcp-discovery-insight": insights_lcpDiscoveryInsight,
		"legacy-javascript-insight": insights_legacyJavascriptInsight,
		"modern-http-insight": insights_modernHttpInsight,
		"network-dependency-tree-insight": insights_networkDependencyTreeInsight,
		"render-blocking-insight": insights_renderBlockingInsight,
		"third-parties-insight": insights_thirdPartiesInsight,
		"viewport-insight": insights_viewportInsight,
	}),
	configSettings: z.object({
		output: z.literal("json"),
		maxWaitForFcp: z.number(),
		maxWaitForLoad: z.number(),
		pauseAfterFcpMs: z.number(),
		pauseAfterLoadMs: z.number(),
		networkQuietThresholdMs: z.number(),
		cpuQuietThresholdMs: z.number(),
		formFactor: z.string(),
		throttling: z.object({
			rttMs: z.number(),
			throughputKbps: z.number(),
			requestLatencyMs: z.number(),
			downloadThroughputKbps: z.number(),
			uploadThroughputKbps: z.number(),
			cpuSlowdownMultiplier: z.number(),
		}),
		throttlingMethod: z.string(),
		screenEmulation: z.object({
			mobile: z.boolean(),
			width: z.number(),
			height: z.number(),
			deviceScaleFactor: z.number(),
			disabled: z.boolean(),
		}),
		emulatedUserAgent: z.string(),
		auditMode: z.boolean(),
		gatherMode: z.boolean(),
		clearStorageTypes: z.array(z.string()),
		disableStorageReset: z.boolean(),
		debugNavigation: z.boolean(),
		channel: z.string(),
		usePassiveGathering: z.boolean(),
		disableFullPageScreenshot: z.boolean(),
		skipAboutBlank: z.boolean(),
		blankPage: z.string(),
		ignoreStatusCode: z.boolean(),
		locale: z.string(),
		blockedUrlPatterns: z.array(z.string()),
		additionalTraceCategories: z.any(),
		extraHeaders: z.any(),
		precomputedLanternData: z.any(),
		onlyAudits: z.any(),
		onlyCategories: z.any(),
		skipAudits: z.any(),
	}),
	categories: z.object({
		performance: z.object({
			title: z.literal("Performance"),
			supportedModes: z.array(z.string()),
			auditRefs: z.array(
				z.object({
					id: z.string(),
					weight: z.number(),
					group: z.string().optional(),
					acronym: z.string().optional(),
				}),
			),
			id: z.string(),
			score: z.number(),
		}),
		accessibility: z.object({
			title: z.literal("Accessibility"),
			description: z.string(),
			manualDescription: z.string(),
			supportedModes: z.array(z.string()),
			auditRefs: z.array(
				z.object({
					id: z.string(),
					weight: z.number(),
					group: z.string().optional(),
					acronym: z.string().optional(),
				}),
			),
			id: z.string(),
			score: z.number(),
		}),
		"best-practices": z.object({
			title: z.literal("Best Practices"),
			supportedModes: z.array(z.string()),
			auditRefs: z.array(
				z.object({
					id: z.string(),
					weight: z.number(),
					group: z.string().optional(),
					acronym: z.string().optional(),
				}),
			),
			id: z.string(),
			score: z.number(),
		}),
		seo: z.object({
			title: z.literal("SEO"),
			description: z.string(),
			manualDescription: z.string(),
			supportedModes: z.array(z.string()),
			auditRefs: z.array(
				z.object({
					id: z.string(),
					weight: z.number(),
					group: z.string().optional(),
					acronym: z.string().optional(),
				}),
			),
			id: z.string(),
			score: z.number(),
		}),
	}),
	categoryGroups: z
		.record(
			z.string(),
			z.object({
				title: z.string(),
				description: z.string().optional(),
			}),
		)
		.nullish(),
	stackPacks: z.array(
		z.object({
			id: z.string(),
			title: z.string(),
			iconDataURL: z.string(),
			descriptions: z.record(z.string(), z.string()),
		}),
	),
	entities: z
		.array(
			z.object({
				name: z.string(),
				homepage: z.string().optional(),
				category: z.string().optional(),
				isFirstParty: z.boolean().optional(),
				isUnrecognized: z.boolean().optional(),
				origins: z.array(z.string()),
			}),
		)
		.optional(),
	fullPageScreenshot: z
		.object({
			screenshot: z.object({
				data: z.string(),
				width: z.number(),
				height: z.number(),
			}),
			nodes: z.record(
				z.string(),
				z.object({
					id: z.string().optional(),
					..._AuditDetailsComponents.Rect.shape,
				}),
			),
		})
		.nullish(),
	timing: z.object({
		entries: z.array(
			z.object({
				duration: z.number().readonly(),
				entryType: z.string().readonly(),
				name: z.string().readonly(),
				startTime: z.number().readonly(),
				gather: z.number().optional(),
			}),
		),
		total: z.number(),
	}),
	i18n: z.object({
		rendererFormattedStrings: z.record(z.string(), z.string()),
		icuMessagePaths: z
			.record(
				z.string(),
				z.array(
					z.string().or(
						z.object({
							path: z.string(),
							values: z.record(z.string(), z.string().or(z.number())),
						}),
					),
				),
			)
			.optional(),
	}),
});
